'use client';

import { useState } from 'react';
import { AuthModal } from './auth-modal';
import { EmailStep } from './steps/email-step';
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
 * Following rulebook:
 * - Component-first architecture
 * - State management with useState
 * - Step-by-step flow
 */
export function AuthFlow({ 
  isOpen, 
  onClose, 
  initialMode = 'login', // eslint-disable-line @typescript-eslint/no-unused-vars
  isHostIntent = false 
}: AuthFlowProps) {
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
