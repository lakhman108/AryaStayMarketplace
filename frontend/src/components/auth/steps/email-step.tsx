'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GoogleAuthButton } from '../google-auth-button';
import { Mail } from 'lucide-react';
import type { AuthMode } from '../auth-flow';

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface EmailStepProps {
  onSubmit: (email: string, mode: AuthMode) => void;
  isHostIntent?: boolean;
}

/**
 * Email Step Component
 * First step in Airbnb-style auth flow
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Form validation with React Hook Form + Zod
 */
export function EmailStep({ onSubmit, isHostIntent }: EmailStepProps) {
  const [mode] = useState<AuthMode>(isHostIntent ? 'signup' : 'login');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const handleFormSubmit = (data: EmailFormData) => {
    onSubmit(data.email, mode);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">
          {isHostIntent ? 'Welcome to Arya Stay' : 'Welcome to Arya Stay'}
        </h2>
        <p className="text-sm text-muted-foreground">
          {isHostIntent 
            ? 'Create an account to start hosting' 
            : 'Enter your email to continue'}
        </p>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="space-y-2">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email"
              className="pl-10 h-12"
              {...register('email')}
            />
          </div>
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full h-12 text-base font-semibold">
          Continue
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">or</span>
        </div>
      </div>

      <GoogleAuthButton registerAsHost={isHostIntent} />

      <p className="text-xs text-muted-foreground text-center">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}
