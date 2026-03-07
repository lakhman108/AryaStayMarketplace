'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useSaveListingStep } from '@/hooks/use-property';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function InstantBookPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [instantBook, setInstantBook] = useState(false);
  const { mutate: saveStep, isPending } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/chapter-finish-setup`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.InstantBook,
      payload: { instant_book: instantBook },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Turn on Instant Book?
        </h1>
        <p className="mt-2 text-gray-600">
          Guests can book automatically without waiting for your approval.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <button
          onClick={() => setInstantBook(true)}
          className={`w-full rounded-lg border-2 p-6 text-left transition-all ${
            instantBook ? 'border-[#8B4513] bg-[#8B4513]/5' : 'border-gray-200'
          }`}
        >
          <h3 className="font-semibold">Use Instant Book</h3>
          <p className="text-sm text-gray-600">Guests can book instantly</p>
        </button>

        <button
          onClick={() => setInstantBook(false)}
          className={`w-full rounded-lg border-2 p-6 text-left transition-all ${
            !instantBook ? 'border-[#8B4513] bg-[#8B4513]/5' : 'border-gray-200'
          }`}
        >
          <h3 className="font-semibold">Approve requests</h3>
          <p className="text-sm text-gray-600">You approve each booking request</p>
        </button>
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
