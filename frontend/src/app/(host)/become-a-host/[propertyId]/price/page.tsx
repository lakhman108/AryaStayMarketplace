'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function PricePage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [price, setPrice] = useState('');
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/instant-book`);
  };

  const handleNext = () => {
    const priceNum = parseFloat(price);
    if (!price || isNaN(priceNum) || priceNum <= 0) {
      return;
    }

    saveStep({
      propertyId,
      step: ListingStep.Price,
      payload: {
        pricing: {
          base_price: priceNum,
          currency: 'USD',
        },
      },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Now, set your price
        </h1>
        <p className="mt-2 text-gray-600">
          You can change it anytime.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save price'}
        </Alert>
      )}

      <div className="mb-8">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold">$</span>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0"
            min="0"
            step="1"
            className="text-3xl font-bold"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">per night</p>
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
            disabled={!price || isPending}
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
