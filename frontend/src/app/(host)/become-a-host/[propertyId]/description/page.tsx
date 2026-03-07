'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

export default function DescriptionPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [description, setDescription] = useState('');
  const { mutate: saveStep, isPending, error } = useSaveListingStep();

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/title`);
  };

  const handleNext = () => {
    if (!description.trim()) {
      return;
    }

    saveStep({
      propertyId,
      step: ListingStep.Description,
      payload: { description: description.trim() },
    });
  };

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Create your description
        </h1>
        <p className="mt-2 text-gray-600">
          Share what makes your place special.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save description'}
        </Alert>
      )}

      <div className="mb-8">
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your place..."
          rows={8}
          maxLength={500}
          className="text-lg"
        />
        <p className="mt-2 text-sm text-gray-500">{description.length}/500</p>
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
            disabled={!description.trim() || isPending}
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
