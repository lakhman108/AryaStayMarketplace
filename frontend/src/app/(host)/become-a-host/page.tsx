'use client';

import { useAuth } from '@/hooks/use-auth';
import { useCreatePropertyDraft } from '@/hooks/use-property';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

export default function BecomeAHostPage() {
  const { isAuthenticated } = useAuth();
  const { mutate: createDraft, isPending, error } = useCreatePropertyDraft();

  const handleGetStarted = () => {
    if (!isAuthenticated) return;
    createDraft({});
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-4xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-900">
              It&apos;s easy to get started on Arya Stay
            </h1>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#8B4513]/10">
                  <span className="text-2xl">🏠</span>
                </div>
              </div>
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">
                  1. Tell us about your place
                </h3>
                <p className="text-gray-600">
                  Share some basic info, such as where it is and how many guests can stay.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#8B4513]/10">
                  <span className="text-2xl">📸</span>
                </div>
              </div>
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">
                  2. Make it stand out
                </h3>
                <p className="text-gray-600">
                  Add 5 or more photos plus a title and description—we&apos;ll help you out.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#8B4513]/10">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
              <div>
                <h3 className="mb-1 text-xl font-semibold text-gray-900">
                  3. Finish up and publish
                </h3>
                <p className="text-gray-600">
                  Choose a starting price, verify a few details, then publish your listing.
                </p>
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                {error instanceof Error ? error.message : 'Failed to create property draft'}
              </Alert>
            )}

            <Button
              size="lg"
              onClick={handleGetStarted}
              disabled={isPending || !isAuthenticated}
              className="h-14 w-full bg-[#8B4513] text-lg text-white hover:bg-[#6B3410] sm:w-auto sm:px-12"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creating...
                </>
              ) : (
                'Get started'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
