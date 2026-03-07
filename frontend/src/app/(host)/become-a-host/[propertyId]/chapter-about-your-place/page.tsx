'use client';

import { use } from 'react';
import { ListingStepWrapper } from '@/components/property/listing-step-wrapper';
import { useSaveListingStep } from '@/hooks/use-property';
import { Button } from '@/components/ui/button';
import { ListingStep } from '@/lib/graphql/queries/property';
import { Home, Loader2 } from 'lucide-react';

export default function ChapterAboutYourPlacePage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const propertyId = parseInt(resolvedParams.propertyId);
  const { mutate: saveStep, isPending } = useSaveListingStep();

  const handleContinue = () => {
    saveStep({
      propertyId,
      step: ListingStep.ChapterAboutYourPlace,
    });
  };

  return (
    <ListingStepWrapper propertyId={propertyId}>
      <div className="mx-auto max-w-2xl text-center">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#8B4513]/10">
          <Home className="h-12 w-12 text-[#8B4513]" />
        </div>

        {/* Title */}
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          Tell us about your place
        </h1>

        {/* Description */}
        <p className="mb-12 text-xl text-gray-600">
          In this step, we&apos;ll ask you which type of property you have and if
          guests will book the entire place or just a room. Then let us know the
          location and how many guests can stay.
        </p>

        {/* Continue Button */}
        <Button
          size="lg"
          onClick={handleContinue}
          disabled={isPending}
          className="h-14 px-12 text-lg"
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
