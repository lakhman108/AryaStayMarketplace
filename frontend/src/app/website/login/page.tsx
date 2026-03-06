import { constructMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LoginForm } from '@/components/auth/login-form';
import { GoogleAuthButton } from '@/components/auth/google-auth-button';

export const metadata = constructMetadata({
  title: 'Login - Arya Stay',
  description: 'Sign in to your Arya Stay account',
});

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-off-white p-4">
      <Card className="w-full max-w-md border-border/40 shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-6">
            <Link href="/website">
              <Image
                src="/logo-brown.svg"
                alt="Arya Stay logo"
                width={160}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
          </div>
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <GoogleAuthButton />
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>

          <LoginForm />
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-center gap-1 text-sm text-muted-foreground pb-8">
          Don&apos;t have an account?
          <Link href="/website/register">
            <Button variant="link" className="px-0 font-bold h-auto">
              Create an account
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
