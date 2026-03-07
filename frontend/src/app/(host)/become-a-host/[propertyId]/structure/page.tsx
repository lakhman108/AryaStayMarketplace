'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PropertyTypeSelector } from '@/components/property/property-type-selector';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function StructurePage() {
  const router = useRouter();
  const params = useParams();
  const propertyId = Number(params.propertyId);
  
  const [selectedStructure, setSelectedStructure] = useState('');
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/chapter-about-your-place`);
  };

  const handleNext = () => {
    if (!selectedStructure) {
      return;
    }

    saveStep({
      propertyId,
      step: ListingStep.Structure,
      payload: { structure: selectedStructure },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-gray-600">Step 2</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Which of these best describes your place?
        </h1>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save property type'}
        </Alert>
      )}

      <PropertyTypeSelector
        value={selectedStructure}
        onChange={setSelectedStructure}
        className="mb-8"
      />

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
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
            disabled={!selectedStructure || isPending}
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
