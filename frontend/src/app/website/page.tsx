'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { AuthFlow } from '@/components/auth/auth-flow';
import type { AuthMode } from '@/components/auth/auth-flow';

export default function WebsitePage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isHostIntent, setIsHostIntent] = useState(false);

  const openAuth = (mode: AuthMode, hostIntent = false) => {
    setAuthMode(mode);
    setIsHostIntent(hostIntent);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-brown.svg"
                alt="Arya Stay logo"
                width={160}
                height={50}
                priority
                className="h-10 w-auto"
              />
            </Link>
            
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => openAuth('signup', true)}
                className="font-semibold"
              >
                Become a host
              </Button>
              <Button
                variant="ghost"
                onClick={() => openAuth('login')}
              >
                Log in
              </Button>
              <Button
                onClick={() => openAuth('signup')}
              >
                Sign up
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Find your next stay
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover unique homes and experiences around the world
          </p>
          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              onClick={() => openAuth('signup')}
            >
              Get started
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => openAuth('signup', true)}
            >
              List your property
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold mb-2">Unique stays</h3>
            <p className="text-gray-600">
              Find amazing places to stay from local hosts
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2">Easy booking</h3>
            <p className="text-gray-600">
              Book your perfect stay in just a few clicks
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Earn as a host</h3>
            <p className="text-gray-600">
              Share your space and earn extra income
            </p>
          </div>
        </div>

        {/* Development Info */}
        <div className="mt-16 p-6 bg-gray-50 rounded-lg border">
          <h2 className="text-lg font-semibold mb-4">Development Progress</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <p>✅ Phase 1: Authentication & User Management</p>
            <p className="text-gray-400">⏳ Phase 2: User Profile & Dashboard</p>
            <p className="text-gray-400">⏳ Phase 3: Property Listing (16-step flow)</p>
            <p className="text-gray-400">⏳ Phase 4: Property Management</p>
            <p className="text-gray-400">⏳ Phase 5: Search & Filters</p>
            <p className="text-gray-400">⏳ Phase 6: Admin Panel</p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </main>

      {/* Auth Modal */}
      <AuthFlow
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        isHostIntent={isHostIntent}
      />
    </div>
  );
}
