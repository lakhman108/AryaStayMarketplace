'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useVerifyEmail, useResendVerification } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { Mail, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email');
  
  const [code, setCode] = useState('');
  const { mutate: verifyEmail, isPending, error, isSuccess } = useVerifyEmail();
  const { mutate: resendCode, isPending: isResending, isSuccess: resendSuccess } = useResendVerification();

  useEffect(() => {
    if (!email) {
      router.push('/website');
    }
  }, [email, router]);

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        router.push('/website/login');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, router]);

  const handleVerify = () => {
    if (!email || code.length !== 6) return;
    verifyEmail({ email, code });
  };

  const handleResend = () => {
    if (!email) return;
    resendCode({ email });
  };

  if (!email) {
    return null;
  }

  if (isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle>Email Verified!</CardTitle>
            <CardDescription>
              Your email has been successfully verified. Redirecting to login...
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href="/website/login" className="text-sm text-[#8B4513] hover:underline font-medium">
              Click here if not redirected
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#8B4513]/10">
            <Mail className="h-8 w-8 text-[#8B4513]" />
          </div>
          <CardTitle>Verify your email</CardTitle>
          <CardDescription>
            We sent a 6-digit verification code to
            <br />
            <span className="font-medium text-gray-900">{email}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              {error instanceof Error ? error.message : 'Verification failed. Please try again.'}
            </Alert>
          )}

          {resendSuccess && (
            <Alert>
              Verification code sent! Please check your email.
            </Alert>
          )}

          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              className="text-center text-2xl tracking-widest"
              disabled={isPending}
            />
            <p className="text-xs text-muted-foreground text-center">
              Enter the code from your email
            </p>
          </div>

          <Button
            onClick={handleVerify}
            disabled={isPending || code.length !== 6}
            className="w-full"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify Email'
            )}
          </Button>

          <div className="text-center">
            <Button
              variant="link"
              onClick={handleResend}
              disabled={isResending}
              className="text-sm"
            >
              {isResending ? 'Sending...' : "Didn't receive the code? Resend"}
            </Button>
          </div>

          <div className="text-center">
            <Link href="/website" className="text-sm text-muted-foreground hover:text-gray-900">
              Back to home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#8B4513]" />
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  );
}
