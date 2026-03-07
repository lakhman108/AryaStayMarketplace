'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { useSaveListingStep } from '@/hooks/use-property';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function OccupancyPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/bathrooms`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.Occupancy,
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-gray-600">Step 7</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Occupancy details
        </h1>
        <p className="mt-2 text-gray-600">
          This step is complete. Click Next to continue.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save step'}
        </Alert>
      )}

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={isPending}
            className="bg-[#8B4513] px-8 text-white hover:bg-[#6B3410]"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Next'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
