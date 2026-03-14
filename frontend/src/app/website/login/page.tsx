'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/home/navbar';
import { StandaloneAuth } from '@/components/auth/standalone-auth';

function LoginContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const hostIntent = searchParams.get('host') === 'true';

  return (
    <div className="pt-32 pb-12 flex items-center justify-center min-h-[calc(100vh-80px)]">
      <StandaloneAuth initialMode={mode} isHostIntent={hostIntent} />
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar 
        onAuthOpen={() => {}} 
        isExpanded={false}
        onExpand={() => {}}
        minimal={true}
      />
      <Suspense fallback={<div className="pt-32 text-center">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
