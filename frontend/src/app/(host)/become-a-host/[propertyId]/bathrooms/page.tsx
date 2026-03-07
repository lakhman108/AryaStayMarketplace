'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2, Plus, Minus } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function BathroomsPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [bathrooms, setBathrooms] = useState(1);
  
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/floor-plan`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.Bathrooms,
      payload: {
        bathrooms: [
          {
            bathroom_count: bathrooms,
            bathroom_type: 'full',
          },
        ],
      },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-gray-600">Step 6</p>
        <h1 className="text-3xl font-bold text-gray-900">
          How many bathrooms?
        </h1>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save bathrooms'}
        </Alert>
      )}

      <div className="mb-8">
        <div className="flex items-center justify-between border-b py-6">
          <span className="text-lg font-medium text-gray-900">Bathrooms</span>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
              disabled={bathrooms <= 1}
              className="h-8 w-8 rounded-full"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-lg font-medium">{bathrooms}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setBathrooms(bathrooms + 1)}
              className="h-8 w-8 rounded-full"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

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
