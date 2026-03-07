'use client';

import { use, useState } from 'react';
import { ListingStepWrapper } from '@/components/property/listing-step-wrapper';
import { useSaveListingStep } from '@/hooks/use-property';
import { Button } from '@/components/ui/button';
import { ListingStep } from '@/lib/graphql/queries/property';
import { Alert } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const PRIVACY_TYPES = [
  {
    value: 'entire_place',
    label: 'An entire place',
    description: 'Guests have the whole place to themselves',
  },
  {
    value: 'private_room',
    label: 'A private room',
    description: 'Guests have their own room in a home, plus access to shared spaces',
  },
  {
    value: 'shared_room',
    label: 'A shared room',
    description: 'Guests sleep in a room or common area that may be shared with others',
  },
];

export default function PrivacyTypePage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const propertyId = parseInt(resolvedParams.propertyId);
  const [selectedType, setSelectedType] = useState<string>('');
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleContinue = () => {
    if (!selectedType) return;

    saveStep({
      propertyId,
      step: ListingStep.PrivacyType,
      payload: { privacy_type: selectedType },
    });
  };

  return (
    <ListingStepWrapper propertyId={propertyId}>
      <div className="mx-auto max-w-2xl">
        {/* Title */}
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          What type of place will guests have?
        </h1>
        <p className="mb-8 text-gray-600">
          Choose the privacy level that best describes your space.
        </p>

        {/* Error Message */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            {error instanceof Error ? error.message : 'Failed to save step'}
          </Alert>
        )}

        {/* Privacy Type Options */}
        <div className="mb-8 space-y-4">
          {PRIVACY_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={cn(
                'w-full rounded-lg border-2 p-6 text-left transition-all hover:border-gray-400',
                selectedType === type.value
                  ? 'border-[#8B4513] bg-[#8B4513]/5'
                  : 'border-gray-200'
              )}
            >
              <div className="font-semibold text-gray-900">{type.label}</div>
              <div className="mt-1 text-sm text-gray-600">{type.description}</div>
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <Button
          size="lg"
          onClick={handleContinue}
          disabled={isPending || !selectedType}
          className="h-14 w-full text-lg"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Saving...
            </>
          ) : (
            'Continue'
          )}
        </Button>
      </div>
    </ListingStepWrapper>
  );
}
