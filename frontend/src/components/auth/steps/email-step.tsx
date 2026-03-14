'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Mail, ChevronDown, Facebook, Apple, Loader2, Smartphone } from 'lucide-react';
import type { AuthMode } from '../auth-flow';
import Image from 'next/image';
import countryList from 'country-codes-list';
import { useGoogleAuth } from '@/hooks/use-auth';
import { Alert } from '@/components/ui/alert';

const countriesData = countryList.customList('countryNameEn', '{countryNameEn} ({countryCallingCode})');
const countryCodes = countryList.customList('countryNameEn', '+{countryCallingCode}');

const countries = Object.entries(countriesData).map(([name, label]) => ({
  name,
  label,
  code: countryCodes[name]
})).sort((a, b) => a.name.localeCompare(b.name));

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type EmailFormData = z.infer<typeof emailSchema>;

// Email Step Schema

interface EmailStepProps {
  onSubmit: (email: string, mode: AuthMode) => void;
  isHostIntent?: boolean;
}

export function EmailStep({ onSubmit, isHostIntent }: EmailStepProps) {
  const [mode] = useState<AuthMode>(isHostIntent ? 'signup' : 'login');
  const [inputMode, setInputMode] = useState<'phone' | 'email'>('phone');
  const [selectedCountry, setSelectedCountry] = useState(countries.find(c => c.name === 'India') || countries[0]);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { mutate: googleAuth, error: googleError } = useGoogleAuth();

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

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    
    // Initialize Google Sign-In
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
      // Google Sign-In not loaded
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
        {/* Airbnb-style Grouped Inputs */}
        {inputMode === 'phone' ? (
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all">
            <div className="relative p-3.5 border-b border-[#B0B0B0] bg-white group cursor-pointer hover:bg-neutral-50 transition-colors">
              <div className="text-[12px] font-normal text-[#717171]">Country/Region</div>
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[16px] text-[#222222]">{selectedCountry.name} ({selectedCountry.code})</span>
                <ChevronDown size={20} className="text-[#222222]" />
              </div>
              {/* Native select overlay for accessibility and functionality */}
              <select
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                value={selectedCountry.name}
                onChange={(e) => {
                  const country = countries.find(c => c.name === e.target.value);
                  if (country) setSelectedCountry(country);
                }}
              >
                {countries.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>
            <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Phone number</div>
               <input
                  {...register('email')}
                  type="tel"
                  placeholder="Phone number"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent"
               />
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-[#B0B0B0] overflow-hidden focus-within:ring-[2px] focus-within:ring-[#222222] transition-all">
            <div className="relative pt-[18px] pb-2.5 px-3.5 bg-white group">
               <div className="text-[12px] font-normal text-[#717171] absolute top-2 left-3.5 opacity-0 group-focus-within:opacity-100 transition-opacity">Email</div>
               <input
                  {...register('email')}
                  type="email"
                  placeholder="Email"
                  className="w-full text-[16px] text-[#222222] bg-transparent border-none outline-none placeholder:text-[#717171] focus:placeholder-transparent"
               />
            </div>
          </div>
        )}
        
        {errors.email && (
          <p className="text-xs text-brand-secondary font-medium ml-1">
            {errors.email.message}
          </p>
        )}

        <div className="text-[12px] text-[#222222] leading-[16px]">
          We&apos;ll call or text you to confirm your number. Standard message and data rates apply. <span className="font-semibold underline cursor-pointer">Privacy Policy</span>
        </div>

        <Button 
          type="submit" 
          className="w-full h-[48px] text-[16px] font-semibold bg-brand-secondary hover:bg-brand-secondary/90 transition shadow-none rounded-lg text-white"
        >
          Continue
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

        {/* Phone/Email Toggle */}
        <button 
          type="button" 
          onClick={() => setInputMode(inputMode === 'phone' ? 'email' : 'phone')}
          className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition"
        >
          <div className="absolute left-6">
            {inputMode === 'phone' ? <Mail size={20} /> : <Smartphone size={20} />}
          </div>
          <span className="text-[14px] font-semibold text-[#222222]">
            Continue with {inputMode === 'phone' ? 'email' : 'phone'}
          </span>
        </button>

        {/* Facebook */}
        <button type="button" className="w-full h-[48px] border border-[#222222] rounded-lg flex items-center justify-center relative hover:bg-neutral-50 transition">
          <Facebook className="absolute left-6 text-[#1877F2]" size={20} fill="#1877F2" />
          <span className="text-[14px] font-semibold text-[#222222]">Continue with Facebook</span>
        </button>
      </div>
    </div>
  );
}
