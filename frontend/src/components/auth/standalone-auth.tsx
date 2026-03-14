'use client';

import { useState } from 'react';
import { EmailStep } from './steps/email-step';
import { PasswordStep } from './steps/password-step';
import { RegisterStep } from './steps/register-step';
import { VerificationStep } from './steps/verification-step';
import { AuthStep, AuthMode } from './auth-flow';
import { ArrowLeft } from 'lucide-react';

interface StandaloneAuthProps {
  initialMode?: AuthMode;
  isHostIntent?: boolean;
}

export function StandaloneAuth({ 
  initialMode = 'login', // eslint-disable-line @typescript-eslint/no-unused-vars
  isHostIntent = false 
}: StandaloneAuthProps) {
  const [step, setStep] = useState<AuthStep>('email');
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (submittedEmail: string, mode: AuthMode) => {
    setEmail(submittedEmail);
    
    if (mode === 'login') {
      setStep('password');
    } else {
      setStep('register');
    }
  };

  const handleBack = () => {
    if (step === 'verification') {
      setStep('register');
    } else {
      setStep('email');
      setEmail('');
    }
  };

  const onSuccess = () => {
    // Redirect or handle success
    window.location.href = '/website';
  };

  return (
    <div className="w-full max-w-[568px] mx-auto bg-white border border-[#DDDDDD] rounded-xl overflow-hidden shadow-none">
      {/* Header matching Airbnb modal header look */}
      <div className="flex items-center px-6 h-[64px] border-b border-neutral-200 relative">
        {step !== 'email' && (
          <button 
            onClick={handleBack}
            className="absolute left-6 p-2 rounded-full hover:bg-neutral-100 transition"
            aria-label="Back"
          >
            <ArrowLeft size={16} className="text-[#222222]" />
          </button>
        )}
        <h1 className="w-full text-center text-[16px] font-extrabold text-[#222222]">
          {step === 'email' ? 'Log in or sign up' : 
           step === 'password' ? 'Log in' : 
           step === 'verification' ? 'Confirm account' : 'Finish signing up'}
        </h1>
      </div>

      <div className="p-6 pt-[32px]">
        {step === 'email' && (
          <EmailStep 
            onSubmit={handleEmailSubmit}
            isHostIntent={isHostIntent}
          />
        )}
        
        {step === 'password' && (
          <PasswordStep 
            email={email}
            onSuccess={onSuccess}
          />
        )}
        
        {step === 'register' && (
          <RegisterStep 
            email={email}
            onSuccess={() => setStep('verification')}
            isHostIntent={isHostIntent}
          />
        )}

        {step === 'verification' && (
          <VerificationStep 
            email={email}
            onSuccess={onSuccess}
          />
        )}
      </div>
    </div>
  );
}
