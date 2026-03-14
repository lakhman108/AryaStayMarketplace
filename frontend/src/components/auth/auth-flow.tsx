'use client';

import { useState } from 'react';
import { AuthModal } from './auth-modal';
import { EmailStep, type EmailCheckResult } from './steps/email-step';
import { PasswordStep } from './steps/password-step';
import { RegisterStep } from './steps/register-step';
import { VerificationStep } from './steps/verification-step';

export type AuthMode = 'login' | 'signup';
export type AuthStep = 'email' | 'password' | 'register' | 'verification';

interface AuthFlowProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: AuthMode;
  isHostIntent?: boolean;
}

/**
 * Auth Flow Component
 * Airbnb-style multi-step authentication
 * 
 * Unified flow:
 * 1. Email step → checkEmail API
 * 2. Not registered → Register step → Verification step
 * 3. Registered + verified → Password step
 * 4. Registered + not verified → Verification step
 */
export function AuthFlow({ 
  isOpen, 
  onClose, 
  initialMode = 'login', // eslint-disable-line @typescript-eslint/no-unused-vars
  isHostIntent = false 
}: AuthFlowProps) {
  const [step, setStep] = useState<AuthStep>('email');
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (submittedEmail: string, _mode: AuthMode, checkResult?: EmailCheckResult) => {
    setEmail(submittedEmail);
    
    if (checkResult === 'verify') {
      setStep('verification');
    } else if (checkResult === 'signup') {
      setStep('register');
    } else {
      setStep('password');
    }
  };

  const handleClose = () => {
    setStep('email');
    setEmail('');
    onClose();
  };

  const getTitle = () => {
    if (step === 'email') {
      return isHostIntent ? 'Finish signing up' : 'Log in or sign up';
    }
    if (step === 'password') {
      return 'Log in';
    }
    if (step === 'verification') {
      return 'Confirm account';
    }
    return 'Finish signing up';
  };

  return (
    <AuthModal isOpen={isOpen} onClose={handleClose} title={getTitle()}>
      {step === 'email' && (
        <EmailStep 
          onSubmit={handleEmailSubmit}
          isHostIntent={isHostIntent}
        />
      )}
      
      {step === 'password' && (
        <PasswordStep 
          email={email}
          onSuccess={handleClose}
          onRequiresVerification={() => setStep('verification')}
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
          onSuccess={handleClose}
        />
      )}
    </AuthModal>
  );
}
