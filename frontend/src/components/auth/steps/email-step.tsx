'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Mail, Facebook, Apple, Loader2, Smartphone } from 'lucide-react';
import type { AuthMode } from '../auth-flow';
import { useCheckEmail, useGoogleAuth, useResendVerification } from '@/hooks/use-auth';
import { Alert } from '@/components/ui/alert';
import { toast } from 'sonner';
import Image from 'next/image';

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type EmailFormData = z.infer<typeof emailSchema>;

export type EmailCheckResult = 'login' | 'signup' | 'verify';

interface EmailStepProps {
  onSubmit: (email: string, mode: AuthMode, checkResult?: EmailCheckResult) => void;
  isHostIntent?: boolean;
}

export function EmailStep({ onSubmit, isHostIntent }: EmailStepProps) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { mutate: googleAuth, error: googleError } = useGoogleAuth();
  const { mutateAsync: checkEmail, isPending: isChecking } = useCheckEmail();
  const { mutate: resendCode } = useResendVerification();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const handleFormSubmit = async (data: EmailFormData) => {
    try {
      const response = await checkEmail({ email: data.email });
      const emailData = response?.checkEmail?.data;

      if (!emailData?.exists) {
        // Email not registered → go to register step
        onSubmit(data.email, 'signup', 'signup');
      } else if (emailData.exists && !emailData.emailVerified) {
        // Registered but not verified → go to verification step
        toast.info('Please verify your email to continue.');
        resendCode({ email: data.email });
        onSubmit(data.email, 'login', 'verify');
      } else {
        // Registered and verified → go to password step
        onSubmit(data.email, 'login', 'login');
      }
    } catch {
      // On error, default to password step
      toast.error('Something went wrong. Please try again.');
    }
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    
    if (typeof window !== 'undefined' && (window as Window & { google?: { accounts: { id: { initialize: (config: { client_id?: string; callback: (response: { credential: string }) => void }) => void; prompt: () => void } } } }).google) {
      const google = (window as unknown as Window & { google: { accounts: { id: { initialize: (config: { client_id?: string; callback: (response: { credential: string }) => void }) => void; prompt: () => void } } } }).google;
      
      google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
        callback: (response: { credential: string }) => {
          googleAuth(
            { token: response.credential, registerAsHost: isHostIntent },
            {
              onSettled: () => {
                setIsGoogleLoading(false);
              },
            }
          );
        },
      });

      google.accounts.id.prompt();
    } else {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="space-y-[24px]">
      <div className="text-[22px] font-semibold text-[#222222] leading-[26px]">
        Welcome to Arya Stay
      </div>

      {googleError && (
        <Alert variant="destructive" className="rounded-xl">
          {googleError instanceof Error ? googleError.message : 'Google sign-in failed. Please try again.'}
        </Alert>
      )}

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all">
          <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
             <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Email</div>
             <input
                {...register('email')}
                type="email"
                placeholder="Email"
                disabled={isChecking}
                className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent disabled:opacity-50"
             />
          </div>
        </div>
        
        {errors.email && (
          <p className="text-xs text-brand-secondary font-medium ml-1">
            {errors.email.message}
          </p>
        )}

        <div className="text-[12px] text-[#222222] leading-[16px]">
          We&apos;ll check if you have an account. If not, we&apos;ll help you create one. <span className="font-semibold underline cursor-pointer">Privacy Policy</span>
        </div>

        <Button 
          type="submit" 
          disabled={isChecking}
          className="w-full h-[48px] text-[16px] font-semibold bg-brand-secondary hover:bg-brand-secondary/90 transition shadow-none rounded-lg text-white"
        >
          {isChecking ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Checking...
            </>
          ) : (
            'Continue'
          )}
        </Button>
      </form>

      <div className="relative flex items-center gap-4">
        <div className="flex-1 h-[1px] bg-neutral-200"></div>
        <span className="text-xs text-neutral-500">or</span>
        <div className="flex-1 h-[1px] bg-neutral-200"></div>
      </div>

      <div className="space-y-[16px]">
        {/* Google */}
        <button 
          type="button" 
          onClick={handleGoogleLogin}
          disabled={isGoogleLoading}
          className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGoogleLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <div className="absolute left-6 w-5 h-5">
                <Image src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" width={20} height={20} />
              </div>
              <span className="text-[14px] font-semibold text-[#222222]">Continue with Google</span>
            </>
          )}
        </button>

        {/* Apple */}
        <button type="button" className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Apple className="absolute left-6" size={20} fill="#222222" />
          <span className="text-[14px] font-semibold text-[#222222]">Continue with Apple</span>
        </button>

        {/* Facebook */}
        <button type="button" className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Facebook className="absolute left-6 text-[#1877F2]" size={20} fill="#1877F2" />
          <span className="text-[14px] font-semibold text-[#222222]">Continue with Facebook</span>
        </button>

        {/* Phone */}
        <button 
          type="button" 
          className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition"
        >
          <div className="absolute left-6">
            <Smartphone size={20} />
          </div>
          <span className="text-[14px] font-semibold text-[#222222]">
            Continue with phone
          </span>
        </button>
      </div>
    </div>
  );
}
