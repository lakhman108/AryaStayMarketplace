'use client';

import { Button } from '@/components/ui/button';
import type { AuthMode } from '@/components/auth/auth-flow';

interface HeroSectionProps {
  onAuthOpen: (mode: AuthMode, hostIntent?: boolean) => void;
}

export function HeroSection({ onAuthOpen }: HeroSectionProps) {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-6 tracking-tight">
          Find your next stay
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-10 font-normal">
          Discover unique homes and experiences around the world
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            onClick={() => onAuthOpen('signup')}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white px-8 h-12 text-base font-semibold rounded-lg shadow-sm"
          >
            Get started
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => onAuthOpen('signup', true)}
            className="border border-gray-800 hover:bg-gray-50 text-gray-800 px-8 h-12 text-base font-semibold rounded-lg"
          >
            List your property
          </Button>
        </div>
      </div>
    </section>
  );
}
