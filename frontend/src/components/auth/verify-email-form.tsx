'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useVerifyEmail, useResendVerification } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { Mail, ArrowRight, Loader2, RefreshCw } from 'lucide-react';

/**
 * Verify Email Form Schema
 * Following rulebook: Use Zod for validation
 */
const verifyEmailSchema = z.object({
  email: z.string().email('Invalid email address'),
  code: z.string().length(6, 'Verification code must be 6 digits'),
});

type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;

interface VerifyEmailFormProps {
  defaultEmail?: string;
}

/**
 * Verify Email Form Component
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Form state with React Hook Form + Zod
 * - Business logic in hooks
 * - Proper error handling
 */
export function VerifyEmailForm({ defaultEmail }: VerifyEmailFormProps) {
  const { mutate: verifyEmail, isPending, error } = useVerifyEmail();
  const { mutate: resendCode, isPending: isResending, isSuccess: resendSuccess } = useResendVerification();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<VerifyEmailFormData>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: defaultEmail || '',
    },
  });

  const email = watch('email');

  const onSubmit = (data: VerifyEmailFormData) => {
    verifyEmail(data);
  };

  const handleResend = () => {
    if (email) {
      resendCode({ email });
    }
  };

  return (
    <div className="grid gap-4">
      {error && (
        <Alert variant="destructive">
          {error instanceof Error ? error.message : 'Verification failed. Please try again.'}
        </Alert>
      )}

      {resendSuccess && (
        <Alert>
          Verification code has been resent to your email.
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              className="pl-10"
              {...register('email')}
              disabled={isPending || !!defaultEmail}
            />
          </div>
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="code">Verification Code</Label>
          <Input
            id="code"
            type="text"
            placeholder="000000"
            maxLength={6}
            className="text-center text-2xl tracking-widest"
            {...register('code')}
            disabled={isPending}
          />
          {errors.code && (
            <p className="text-sm text-destructive">{errors.code.message}</p>
          )}
          <p className="text-sm text-muted-foreground">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        <Button
          type="submit"
          className="w-full mt-2 gap-2 h-11 text-base"
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify Email <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <div className="text-center">
        <Button
          type="button"
          variant="link"
          onClick={handleResend}
          disabled={isResending || !email}
          className="gap-2"
        >
          {isResending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Resending...
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              Resend Code
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
