'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLogin } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

const passwordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type PasswordFormData = z.infer<typeof passwordSchema>;

interface PasswordStepProps {
  email: string;
  onSuccess: () => void;
  onRequiresVerification?: () => void;
}

/**
 * Password Step Component
 * Login password entry step
 */
export function PasswordStep({ email, onSuccess, onRequiresVerification }: PasswordStepProps) {
  const { mutate: login, isPending, error } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = (data: PasswordFormData) => {
    login(
      { email, password: data.password },
      {
        onSuccess: (response) => {
          if (response?.login?.data?.user?.requiresVerification) {
            onRequiresVerification?.();
            return;
          }
          if (response?.login?.success) {
            onSuccess();
          }
        },
      }
    );
  };

  return (
    <div className="space-y-[24px]">

      {error && (
        <Alert variant="destructive" className="rounded-xl">
          {error instanceof Error ? error.message : 'Invalid email or password. Please try again.'}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-[24px]">
        {/* Show email being used */}
        <div className="rounded-lg border border-[#B0B0B0] overflow-hidden bg-[#F7F7F7]" role="status" aria-label="Login email">
          <div className="relative pt-[18px] pb-2.5 px-3.5">
            <div className="text-[12px] font-normal text-[#717171]">Email</div>
            <div className="text-[16px] text-[#222222] opacity-70" aria-readonly="true">{email}</div>
          </div>
        </div>

        <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all relative">
          <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
             <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Password</div>
             <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent pr-12"
                autoFocus
                disabled={isPending}
             />
             <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold underline text-[#222222] hover:text-black transition"
             >
                {showPassword ? 'Hide' : 'Show'}
             </button>
          </div>
        </div>

        {errors.password && (
          <p className="text-xs text-brand-secondary font-medium ml-1">
            {errors.password.message}
          </p>
        )}

        <Button
          type="submit"
          className="w-full h-[48px] text-[16px] font-semibold bg-brand-secondary hover:bg-brand-secondary/90 transition shadow-none rounded-lg text-white"
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Logging in...
            </>
          ) : (
            'Log in'
          )}
        </Button>
      </form>

      <div className="space-y-4">
        <button type="button" className="block text-[14px] text-[#222222] font-semibold underline hover:text-black">
          Forgotten your password?
        </button>
      </div>
    </div>
  );
}
