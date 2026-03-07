import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { UserService } from '@/services/user.service';
import { useAuthStore } from '@/stores/use-auth-store';

/**
 * Hook to get current user profile
 * 
 * Following rulebook: Use TanStack Query for server state
 */
export const useUser = () => {
  return useQuery({
    queryKey: ['user', 'me'],
    queryFn: async () => {
      const response = await UserService.getUser();
      return response;
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

/**
 * Hook for updating user profile
 */
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { setUser, user } = useAuthStore();

  return useMutation({
    mutationFn: UserService.updateUser,
    onSuccess: (data) => {
      if (data?.updateUser?.success && data?.updateUser?.data) {
        // Update auth store with new user information
        if (user) {
          setUser({
            ...user,
            usr_first_name: data.updateUser.data.usr_first_name,
            usr_last_name: data.updateUser.data.usr_last_name,
            usr_email: data.updateUser.data.usr_email!,
          });
        }

        // Invalidate user query to refetch updated data
        queryClient.invalidateQueries({ queryKey: ['user', 'me'] });
      }
    },
  });
};
