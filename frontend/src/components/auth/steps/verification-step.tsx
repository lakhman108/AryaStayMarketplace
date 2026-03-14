'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useVerifyEmail, useResendVerification } from '@/hooks/use-auth';
import { Alert } from '@/components/ui/alert';

interface VerificationStepProps {
  email: string;
  onSuccess: () => void;
}

export function VerificationStep({ email, onSuccess }: VerificationStepProps) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  const { mutate: verifyEmail, isPending: isVerifying, error } = useVerifyEmail();
  const { mutate: resendCode, isPending: isResending, isSuccess: resendSuccess } = useResendVerification();

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newCode = [...code];
    pastedData.forEach((char, i) => {
      if (/^\d$/.test(char)) {
        newCode[i] = char;
      }
    });
    setCode(newCode);
    inputRefs.current[Math.min(pastedData.length, 5)]?.focus();
  };

  const handleSubmit = () => {
    const verificationCode = code.join('');
    if (verificationCode.length === 6) {
      verifyEmail(
        { email, code: verificationCode },
        {
          onSuccess: (response) => {
            if (response?.verifyEmail?.success) {
              onSuccess();
            }
          },
        }
      );
    }
  };

  const handleResend = () => {
    resendCode({ email });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-[22px] font-semibold text-[#222222]">Enter your verification code</h2>
        <p className="text-[14px] text-[#222222]">
          Enter the code we&apos;ve emailed to <span className="font-semibold">{email}</span>.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="rounded-xl">
          {error instanceof Error ? error.message : 'Verification failed. Please try again.'}
        </Alert>
      )}

      {resendSuccess && (
        <Alert className="rounded-xl">
          Verification code sent! Please check your email.
        </Alert>
      )}

      <div className="flex gap-2 py-4">
        {['otp-1', 'otp-2', 'otp-3', 'otp-4', 'otp-5', 'otp-6'].map((key, i) => (
          <input
            key={key}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            value={code[i]}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            disabled={isVerifying}
            className="size-[48px] border border-[#B0B0B0] rounded-lg text-center text-[20px] font-semibold focus:border-[#222222] focus:ring-[2px] focus:ring-[#222222] outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
        ))}
      </div>

      <div className="pt-2">
        <p className="text-[14px] text-[#222222]">
          Haven&apos;t received an email?{' '}
          <button 
            onClick={handleResend}
            disabled={isResending}
            className="font-semibold underline hover:text-black disabled:opacity-50"
          >
            {isResending ? 'Sending...' : 'Try again'}
          </button>
        </p>
      </div>

      {code.join('').length === 6 && (
        <Button
          onClick={handleSubmit}
          disabled={isVerifying}
          className="w-full h-[48px] bg-brand-secondary hover:bg-brand-secondary/90 transition text-white font-semibold rounded-lg"
        >
          {isVerifying ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Verifying...
            </>
          ) : (
            'Confirm'
          )}
        </Button>
      )}
    </div>
  );
}
