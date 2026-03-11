'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Mail, ChevronDown, Facebook, Apple } from 'lucide-react';
import type { AuthMode } from '../auth-flow';
import Image from 'next/image';

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface EmailStepProps {
  onSubmit: (email: string, mode: AuthMode) => void;
  isHostIntent?: boolean;
}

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
      <div className="text-xl font-semibold text-neutral-800">
        Welcome to Arya Stay
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        {/* Airbnb-style Grouped Inputs */}
        <div className="rounded-xl border border-neutral-300 overflow-hidden focus-within:ring-2 focus-within:ring-black transition-all">
          <div className="relative p-3.5 border-b border-neutral-300 bg-white group cursor-pointer">
            <div className="text-[10px] font-bold text-neutral-500 uppercase">Country/Region</div>
            <div className="flex items-center justify-between pt-0.5">
              <span className="text-sm">India (+91)</span>
              <ChevronDown size={18} className="text-neutral-500" />
            </div>
          </div>
          <div className="relative pt-3.5 pb-2.5 px-3.5 bg-white group">
             <div className="text-[10px] font-bold text-neutral-500 uppercase absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Email</div>
             <input
                {...register('email')}
                type="email"
                placeholder="Email"
                className="w-full text-sm bg-transparent border-none outline-none placeholder:text-neutral-500 focus:placeholder-transparent"
             />
          </div>
        </div>
        
        {errors.email && (
          <p className="text-xs text-brand-secondary font-medium ml-1">
            {errors.email.message}
          </p>
        )}

        <div className="text-[11px] text-neutral-600 leading-tight">
          We&apos;ll call or text you to confirm your number. Standard message and data rates apply. <span className="font-semibold underline cursor-pointer">Privacy Policy</span>
        </div>

        <Button 
          type="submit" 
          className="w-full h-12 text-base font-semibold bg-brand-secondary hover:bg-brand-secondary/90 transition shadow-sm rounded-lg"
        >
          Continue
        </Button>
      </form>

      <div className="relative flex items-center gap-4">
        <div className="flex-1 h-[1px] bg-neutral-200"></div>
        <span className="text-xs text-neutral-500">or</span>
        <div className="flex-1 h-[1px] bg-neutral-200"></div>
      </div>

      <div className="space-y-3">
        {/* Facebook */}
        <button className="w-full h-12 border border-neutral-800 rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Facebook className="absolute left-6 text-[#1877F2]" size={20} fill="#1877F2" />
          <span className="text-sm font-semibold">Continue with Facebook</span>
        </button>

        {/* Google (Custom styled to match Airbnb) */}
        <button className="w-full h-12 border border-neutral-800 rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
           <div className="absolute left-6 w-5 h-5">
             <Image src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" width={20} height={20} />
           </div>
          <span className="text-sm font-semibold">Continue with Google</span>
        </button>

        {/* Apple */}
        <button className="w-full h-12 border border-neutral-800 rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Apple className="absolute left-6" size={20} fill="currentColor" />
          <span className="text-sm font-semibold">Continue with Apple</span>
        </button>

        {/* Email */}
        <button className="w-full h-12 border border-neutral-800 rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Mail className="absolute left-6" size={20} />
          <span className="text-sm font-semibold">Continue with email</span>
        </button>
      </div>
    </div>
  );
}
