'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { GoogleMapsProvider } from '@/components/maps/google-maps-provider';

export default function HostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/website');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const isHost = user?.roles?.includes('host');

  if (!isHost) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            Host Access Required
          </h1>
          <p className="mb-6 text-gray-600">
            You need to register as a host to access this page. Please complete your host
            registration to continue.
          </p>
          <div className="space-y-3">
            <Button
              onClick={() => router.push('/become-a-host/commitment')}
              className="w-full bg-[#8B4513] text-white hover:bg-[#6B3410]"
            >
              Become a Host
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/dashboard/profile')}
              className="w-full"
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GoogleMapsProvider>
      <div className="min-h-screen bg-white">
        <header className="sticky top-0 z-50 border-b bg-white">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/dashboard/profile" className="flex items-center">
              <Image
                src="/logo-brown.svg"
                alt="Arya Stay logo"
                width={160}
                height={50}
                priority
                className="h-10 w-auto"
              />
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/dashboard/profile')}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </GoogleMapsProvider>
  );
}
