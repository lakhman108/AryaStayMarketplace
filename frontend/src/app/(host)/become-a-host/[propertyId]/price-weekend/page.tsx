'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSaveListingStep } from '@/hooks/use-property';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function PriceWeekendPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [enabled, setEnabled] = useState(false);
  const [weekendPrice, setWeekendPrice] = useState('');
  const { mutate: saveStep, isPending } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/price`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.PriceWeekend,
      payload: {
        weekend_pricing: {
          enabled,
          weekend_price: enabled ? parseFloat(weekendPrice) : 0,
        },
      },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Weekend pricing
        </h1>
        <p className="mt-2 text-gray-600">
          Set a different price for weekends (Friday & Saturday nights).
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <button
          onClick={() => setEnabled(false)}
          className={`w-full rounded-lg border-2 p-6 text-left transition-all ${
            !enabled ? 'border-[#8B4513] bg-[#8B4513]/5' : 'border-gray-200'
          }`}
        >
          <h3 className="font-semibold">Use same price</h3>
        </button>

        <button
          onClick={() => setEnabled(true)}
          className={`w-full rounded-lg border-2 p-6 text-left transition-all ${
            enabled ? 'border-[#8B4513] bg-[#8B4513]/5' : 'border-gray-200'
          }`}
        >
          <h3 className="font-semibold">Set weekend price</h3>
        </button>

        {enabled && (
          <div className="flex items-center gap-2 pl-6">
            <span className="text-2xl font-bold">$</span>
            <Input
              type="number"
              value={weekendPrice}
              onChange={(e) => setWeekendPrice(e.target.value)}
              placeholder="0"
              min="0"
              className="text-2xl font-bold"
            />
          </div>
        )}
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
            disabled={isPending || (enabled && !weekendPrice)}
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
