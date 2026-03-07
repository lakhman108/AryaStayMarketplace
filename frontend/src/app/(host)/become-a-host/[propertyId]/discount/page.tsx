'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSaveListingStep } from '@/hooks/use-property';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function DiscountPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [weeklyDiscount, setWeeklyDiscount] = useState('0');
  const [monthlyDiscount, setMonthlyDiscount] = useState('0');
  const { mutate: saveStep, isPending } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/price-weekend`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.Discount,
      payload: {
        discounts: {
          weekly_discount_percent: parseFloat(weeklyDiscount) || 0,
          monthly_discount_percent: parseFloat(monthlyDiscount) || 0,
        },
      },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Add discounts
        </h1>
        <p className="mt-2 text-gray-600">
          Help your place stand out to get booked faster and earn your first reviews.
        </p>
      </div>

      <div className="mb-8 space-y-6">
        <div>
          <label className="mb-2 block font-medium">Weekly discount (%)</label>
          <Input
            type="number"
            value={weeklyDiscount}
            onChange={(e) => setWeeklyDiscount(e.target.value)}
            placeholder="0"
            min="0"
            max="100"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Monthly discount (%)</label>
          <Input
            type="number"
            value={monthlyDiscount}
            onChange={(e) => setMonthlyDiscount(e.target.value)}
            placeholder="0"
            min="0"
            max="100"
          />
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
              'Publish'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
