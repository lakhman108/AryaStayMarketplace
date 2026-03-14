'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRegister } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { Lock, User, Phone, ArrowLeft, Loader2, Calendar } from 'lucide-react';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  birthDate: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Please enter a valid date (dd/mm/yyyy)'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface RegisterStepProps {
  email: string;
  onBack: () => void;
  onSuccess: () => void;
  isHostIntent?: boolean;
}

/**
 * Register Step Component
 * Multi-field registration step
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Business logic in hooks
 * - Form validation with React Hook Form + Zod
 */
import { useState } from 'react';

export function RegisterStep({ email, onBack, onSuccess, isHostIntent }: RegisterStepProps) {
  const { mutate: register, isPending, error } = useRegister();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...registerData } = data;
    register(
      {
        email,
        ...registerData,
        registerAsHost: isHostIntent,
      },
      {
        onSuccess: () => {
          onSuccess();
        },
      }
    );
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length > 8) value = value.slice(0, 8);
    
    // Auto-insert slashes
    if (value.length > 4) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}/${value.slice(4)}`;
    } else if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    
    e.target.value = value;
    registerField('birthDate').onChange(e);
  };

  return (
    <div className="space-y-[24px]">

      {error && (
        <Alert variant="destructive" className="rounded-xl">
          {error instanceof Error ? error.message : 'Registration failed. Please try again.'}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-[24px]">
        {/* 1. Legal Name Section */}
        <div className="space-y-4">
          <h2 className="text-[16px] font-semibold text-[#222222]">Legal name</h2>
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all">
            <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group border-b border-[#B0B0B0]">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">First name on ID</div>
               <input
                  {...registerField('firstName')}
                  type="text"
                  placeholder="First name on ID"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent"
               />
            </div>
            <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Last name on ID</div>
               <input
                  {...registerField('lastName')}
                  type="text"
                  placeholder="Last name on ID"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent"
               />
            </div>
          </div>
          <p className="text-[12px] text-[#717171] leading-tight mt-1">
            Make sure this matches the name on your government ID. If you go by another name, you can <span className="underline font-semibold cursor-pointer text-[#222222]">add a preferred first name</span>.
          </p>
        </div>

        {/* 2. Date of Birth Section */}
        <div className="space-y-4">
          <h2 className="text-[16px] font-semibold text-[#222222]">Date of birth</h2>
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all relative">
            <div className={`relative pt-[20px] pb-1.5 px-3.5 bg-white group h-[56px] flex flex-col justify-end ${errors.birthDate ? 'border-brand-secondary' : ''}`}>
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 transition-all origin-top-left pointer-events-none group-focus-within:scale-100 group-focus-within:translate-y-0 group-[:not(:placeholder-shown)]:scale-100 group-[:not(:placeholder-shown)]:translate-y-0 scale-[1.3] translate-y-3.5 opacity-100">Date of birth</div>
               <div className="flex items-center justify-between">
                 <input
                    {...registerField('birthDate')}
                    type="text"
                    placeholder="dd/mm/yyyy"
                    maxLength={10}
                    onChange={handleDateChange}
                    className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-transparent group-focus-within:placeholder:text-[#717171] transition-all"
                 />
                 <Calendar size={20} className="text-[#222222] ml-2" />
               </div>
            </div>
          </div>
          {errors.birthDate && (
            <p className="text-xs text-brand-secondary font-medium ml-1">
              {errors.birthDate.message}
            </p>
          )}
          <p className="text-[12px] text-[#717171] leading-tight mt-1">
            To sign up, you need to be at least 18. Your birthday won&apos;t be shared with other people who use Arya Stay.
          </p>
        </div>

        {/* 3. Contact Info Section */}
        <div className="space-y-4">
          <h2 className="text-[16px] font-semibold text-[#222222]">Contact info</h2>
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all bg-[#F7F7F7]">
            <div className="relative pt-[18px] pb-2.5 px-3.5 group">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-100">Email</div>
               <input
                  value={email}
                  readOnly
                  type="email"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none cursor-not-allowed opacity-70"
               />
            </div>
          </div>
          <p className="text-[12px] text-[#717171] leading-tight mt-1">
            We&apos;ll email you trip confirmations and receipts.
          </p>
        </div>

        {/* 4. Password Section */}
        <div className="space-y-4">
          <h2 className="text-[16px] font-semibold text-[#222222]">Password</h2>
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all relative">
            <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Password</div>
               <input
                  {...registerField('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent pr-12"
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
        </div>

        <div className="pt-4 border-t border-neutral-200">
          <p className="text-[12px] text-[#222222] leading-relaxed mb-6">
            By selecting <span className="font-semibold">Agree and continue</span>, I agree to Arya Stay&apos;s <span className="underline font-semibold cursor-pointer">Terms of Service</span>, <span className="underline font-semibold cursor-pointer">Payments Terms of Service</span> and acknowledge the <span className="underline font-semibold cursor-pointer">Privacy Policy</span>.
          </p>

          <Button
            type="submit"
            className="w-full h-[48px] text-[16px] font-semibold bg-brand-secondary hover:bg-brand-secondary/90 transition shadow-none rounded-lg text-white"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Agreeing...
              </>
            ) : (
              'Agree and continue'
            )}
          </Button>
        </div>

        <div className="flex items-start gap-4 pt-6 border-t border-neutral-200">
           <div className="flex-1 space-y-4">
              <p className="text-[12px] text-[#717171] leading-tight">
                Arya Stay will send you members-only deals, inspiration, marketing emails, and push notifications. You can opt out of receiving these at any time in your account settings or directly from the marketing notification.
              </p>
              <div className="flex items-start gap-3">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    className="peer appearance-none size-6 rounded-[4px] border border-[#B0B0B0] checked:bg-[#222222] checked:border-[#222222] cursor-pointer transition-all relative" 
                    id="mkt" 
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100 transition-opacity">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
                <label htmlFor="mkt" className="text-[14px] text-[#222222] leading-tight cursor-pointer font-normal pt-0.5">
                  I don&apos;t want to receive marketing messages from Arya Stay.
                </label>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
}
