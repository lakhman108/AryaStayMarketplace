'use client';

import { use } from 'react';
import { ListingStepWrapper } from '@/components/property/listing-step-wrapper';
import { useSaveListingStep } from '@/hooks/use-property';
import { Button } from '@/components/ui/button';
import { ListingStep } from '@/lib/graphql/queries/property';
import { Sparkles, Loader2 } from 'lucide-react';

export default function ChapterStandOutPage({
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
      step: ListingStep.ChapterStandOut,
    });
  };

  return (
    <ListingStepWrapper propertyId={propertyId}>
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#8B4513]/10">
          <Sparkles className="h-12 w-12 text-[#8B4513]" />
        </div>

        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          Make your place stand out
        </h1>

        <p className="mb-12 text-xl text-gray-600">
          In this step, we&apos;ll ask you to add photos of your place, create a title, and write a description.
        </p>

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
