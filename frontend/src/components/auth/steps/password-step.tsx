'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLogin } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { Lock, ArrowLeft, Loader2 } from 'lucide-react';

const passwordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type PasswordFormData = z.infer<typeof passwordSchema>;

interface PasswordStepProps {
  email: string;
  onBack: () => void;
  onSuccess: () => void;
}

/**
 * Password Step Component
 * Login password entry step
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Business logic in hooks
 * - Form validation with React Hook Form + Zod
 */
export function PasswordStep({ email, onBack, onSuccess }: PasswordStepProps) {
  const { mutate: login, isPending, error } = useLogin();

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
          // Only close modal if login was successful
          if (response?.login?.success) {
            onSuccess();
          }
          // If verification required, the hook will handle redirect
        },
      }
    );
  };

  return (
    <div className="space-y-6">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="gap-2 -ml-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <div>
        <h2 className="text-2xl font-semibold mb-2">Enter your password</h2>
        <p className="text-sm text-muted-foreground">{email}</p>
      </div>

      {error && (
        <Alert variant="destructive">
          {error instanceof Error ? error.message : 'Login failed. Please try again.'}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Password"
              className="pl-10 h-12"
              {...register('password')}
              disabled={isPending}
              autoFocus
            />
          </div>
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <Button
          type="button"
          variant="link"
          className="px-0 font-normal h-auto text-sm"
        >
          Forgot password?
        </Button>

        <Button
          type="submit"
          className="w-full h-12 text-base font-semibold"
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
    </div>
  );
}
