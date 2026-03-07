'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2, Plus, Minus } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function FloorPlanPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [guests, setGuests] = useState(1);
  const [bedrooms, setBedrooms] = useState(1);
  const [beds, setBeds] = useState(1);
  
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/location`);
  };

  const handleNext = () => {
    saveStep({
      propertyId,
      step: ListingStep.FloorPlan,
      payload: {
        floor_plan: {
          max_guests: guests,
          bedrooms,
          beds,
        },
      },
    });
  };

  const Counter = ({
    label,
    value,
    onChange,
    min = 0,
  }: {
    label: string;
    value: number;
    onChange: (val: number) => void;
    min?: number;
  }) => (
    <div className="flex items-center justify-between border-b py-6">
      <span className="text-lg font-medium text-gray-900">{label}</span>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="h-8 w-8 rounded-full"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center text-lg font-medium">{value}</span>
        <Button
          variant="outline"
          size="icon"
          onClick={() => onChange(value + 1)}
          className="h-8 w-8 rounded-full"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-gray-600">Step 5</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Share some basics about your place
        </h1>
        <p className="mt-2 text-gray-600">
          You&apos;ll add more details later, like bed types.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save floor plan'}
        </Alert>
      )}

      <div className="mb-8">
        <Counter label="Guests" value={guests} onChange={setGuests} min={1} />
        <Counter label="Bedrooms" value={bedrooms} onChange={setBedrooms} />
        <Counter label="Beds" value={beds} onChange={setBeds} min={1} />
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
