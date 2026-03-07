'use client';

import { usePropertyProgress } from '@/hooks/use-property';
import { ListingProgress } from './listing-progress';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

interface ListingStepWrapperProps {
  propertyId: number;
  children: ReactNode;
  showProgress?: boolean;
}

/**
 * Listing Step Wrapper Component
 * Wraps each listing step with progress bar and navigation
 * 
 * Following rulebook: Component-first architecture
 */
export function ListingStepWrapper({
  propertyId,
  children,
  showProgress = true,
}: ListingStepWrapperProps) {
  const router = useRouter();
  const { data, isLoading } = usePropertyProgress(propertyId);

  const progress = data?.getPropertyProgress?.data;

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Progress Bar */}
      {showProgress && progress && (
        <div className="sticky top-16 z-40 border-b bg-white">
          <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 lg:px-8">
            <ListingProgress
              completedCount={progress.completed_count || 0}
              totalSteps={progress.total_steps || 16}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        {children}
      </div>
    </div>
  );
}
