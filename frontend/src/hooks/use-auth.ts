import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/use-auth-store';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

/**
 * Hook to get current authenticated user
 * 
 * Following rulebook: Use TanStack Query for server state
 */
export const useAuth = () => {
  const { setUser, user, isAuthenticated } = useAuthStore();

  const { isLoading, error, refetch } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const response = await AuthService.getMe();
      if (response?.getMe?.success && response?.getMe?.data) {
        setUser({
          usr_id: response.getMe.data.usr_id!,
          usr_email: response.getMe.data.usr_email!,
          usr_first_name: response.getMe.data.usr_first_name,
          usr_last_name: response.getMe.data.usr_last_name,
          roles: response.getMe.data.roles,
          emailVerified: true,
        });
      } else {
        setUser(null);
      }
      return response;
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    refetch,
  };
};

/**
 * Hook for checking email registration status
 */
export const useCheckEmail = () => {
  return useMutation({
    mutationFn: AuthService.checkEmail,
  });
};

/**
 * Hook for user registration
 */
export const useRegister = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.register,
    onSuccess: (data) => {
      if (data?.register?.success) {
        // Invalidate auth query to refetch user
        queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
        
        // Always redirect to verify email after registration
        if (data?.register?.data?.user?.usr_email) {
          router.push(`/website/verify-email?email=${data.register.data.user.usr_email}`);
        }
      }
    },
  });
};

/**
 * Hook for user login
 */
export const useLogin = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: AuthService.login,
    onSuccess: (data) => {
      if (!data?.login?.success && data?.login?.data?.user?.requiresVerification) {
        toast.info('Please verify your email before logging in.');
        router.push(`/website/verify-email?email=${data.login.data.user.usr_email}`);
        return;
      }

      if (!data?.login?.success) {
        toast.error(data?.login?.message || 'Login failed. Please try again.');
        return;
      }

      if (data?.login?.success && data?.login?.data?.user) {
        const { user, accessToken, refreshToken } = data.login.data;
        
        if (accessToken) {
          localStorage.setItem('accessToken', accessToken);
        }
        if (refreshToken) {
          localStorage.setItem('refreshToken', refreshToken);
        }
        
        setUser({
          usr_id: user.usr_id!,
          usr_email: user.usr_email!,
          usr_first_name: user.usr_first_name,
          usr_last_name: user.usr_last_name,
          roles: user.roles,
          emailVerified: user.emailVerified,
        });

        queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
        toast.success('Login successful!');
        router.push('/dashboard');
      }
    },
    onError: (error) => {
      const message = error instanceof Error ? error.message : 'Login failed. Please try again.';
      toast.error(message);
    },
  });
};

/**
 * Hook for user logout
 */
export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();

  return useMutation({
    mutationFn: AuthService.logout,
    onSuccess: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      logout();
      queryClient.clear();
      router.push('/login');
    },
  });
};

/**
 * Hook for email verification
 */
export const useVerifyEmail = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.verifyEmail,
    onSuccess: (data) => {
      if (data?.verifyEmail?.success) {
        queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
        toast.success('Email verified successfully!');
      }
    },
    onError: (error) => {
      const message = error instanceof Error ? error.message : 'Verification failed. Please try again.';
      toast.error(message);
    },
  });
};

/**
 * Hook to resend verification code
 */
export const useResendVerification = () => {
  return useMutation({
    mutationFn: AuthService.resendVerification,
  });
};

/**
 * Hook for Google OAuth
 */
export const useGoogleAuth = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: AuthService.googleAuth,
    onSuccess: (data) => {
      if (data?.googleAuth?.success && data?.googleAuth?.data?.user) {
        setUser({
          usr_id: data.googleAuth.data.user.usr_id!,
          usr_email: data.googleAuth.data.user.usr_email!,
          usr_first_name: data.googleAuth.data.user.usr_first_name,
          usr_last_name: data.googleAuth.data.user.usr_last_name,
          usr_profile_picture: data.googleAuth.data.user.usr_profile_picture,
          roles: data.googleAuth.data.user.roles,
          emailVerified: data.googleAuth.data.user.emailVerified,
        });

        queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });

        // Redirect based on verification status
        if (data?.googleAuth?.data?.user?.requiresVerification) {
          router.push(`/verify-email?email=${data.googleAuth.data.user.usr_email}`);
        } else {
          router.push('/dashboard');
        }
      }
    },
  });
};
