'use client';

import { use, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { 
  useSaveListingStep, 
  usePropertyImages, 
  useUploadPropertyImage,
  useDeletePropertyImage 
} from '@/hooks/use-property';
import { ArrowLeft, Loader2, Upload, X, Star, Image as ImageIcon } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';

interface PropertyImage {
  pro_pho_id: number;
  pro_pho_name: string;
  pro_pho_caption?: string;
  pro_pho_is_cover: boolean;
  pro_pho_sort_order: number;
  image_url: string;
}

export default function PhotoLandingPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const { data: imagesData, isLoading: loadingImages, refetch } = usePropertyImages(propertyId);
  const { mutate: uploadImage, isPending: uploading } = useUploadPropertyImage();
  const { mutate: deleteImage } = useDeletePropertyImage(propertyId);
  const { mutate: saveStep, isPending: savingStep, error: saveError } = useSaveListingStep();

  const images = (imagesData?.getPropertyImages?.data || []) as PropertyImage[];
  const minPhotos = 1;
  const hasEnoughPhotos = images.length >= minPhotos;

  // Debug logging (temporary)
  if (typeof window !== 'undefined') {
    (window as any).debugImages = {
      imagesData,
      images,
      loadingImages,
      uploading,
    };
  }

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/chapter-stand-out`);
  };

  const handleNext = () => {
    if (!hasEnoughPhotos) {
      setUploadError(`Please upload at least ${minPhotos} photo`);
      return;
    }
    saveStep({
      propertyId,
      step: ListingStep.PhotoLanding,
    });
  };

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploadError(null);
    const file = files[0];

    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Please upload a PNG, JPG, or WebP image');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Image size must be less than 10MB');
      return;
    }

    uploadImage(
      {
        propertyId,
        file,
        isCover: images.length === 0,
        sortOrder: images.length,
      },
      {
        onSuccess: () => {
          refetch();
        },
        onError: (error) => {
          setUploadError(error instanceof Error ? error.message : 'Failed to upload image');
        },
      }
    );
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDelete = (photoId: number) => {
    deleteImage({ photoId });
  };

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 py-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Add photos of your place
        </h1>
        <p className="mt-2 text-gray-600">
          You&apos;ll need at least {minPhotos} photo to get started. You can add more or make changes later.
        </p>
        <p className="mt-1 text-sm text-gray-500">
          {images.length} / {minPhotos} photo{minPhotos > 1 ? 's' : ''} uploaded
        </p>
      </div>

      {(uploadError || saveError) && (
        <Alert variant="destructive" className="mb-6">
          {uploadError || (saveError instanceof Error ? saveError.message : 'Failed to save')}
        </Alert>
      )}

      {uploading && (
        <Alert className="mb-6 border-blue-200 bg-blue-50 text-blue-900">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Uploading image...
        </Alert>
      )}

      {process.env.NODE_ENV === 'development' && (
        <div className="mb-4 rounded border bg-gray-50 p-4 text-xs">
          <p>Debug Info:</p>
          <p>Loading: {loadingImages ? 'Yes' : 'No'}</p>
          <p>Uploading: {uploading ? 'Yes' : 'No'}</p>
          <p>Images count: {images.length}</p>
          <p>Has data: {imagesData ? 'Yes' : 'No'}</p>
          <p>Success: {imagesData?.getPropertyImages?.success ? 'Yes' : 'No'}</p>
        </div>
      )}

      {loadingImages ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      ) : (
        <>
          <div
            className={`mb-6 rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
              isDragging
                ? 'border-[#8B4513] bg-[#8B4513]/5'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
            />
            
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Upload className="h-8 w-8 text-gray-600" />
            </div>
            
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              Drag your photos here
            </h3>
            <p className="mb-4 text-sm text-gray-600">
              Choose at least {minPhotos} photo (PNG, JPG, or WebP)
            </p>
            
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              variant="outline"
              className="mx-auto"
            >
              {uploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Upload from your device
                </>
              )}
            </Button>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {images.map((image) => (
                <div
                  key={image.pro_pho_id}
                  className="group relative aspect-square overflow-hidden rounded-lg"
                >
                  <img
                    src={image.image_url}
                    alt={image.pro_pho_caption || 'Property photo'}
                    className="h-full w-full object-cover"
                  />
                  
                  {image.pro_pho_is_cover && (
                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white px-2 py-1 text-xs font-medium shadow-sm">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      Cover
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/40">
                    <button
                      onClick={() => handleDelete(image.pro_pho_id)}
                      className="absolute right-2 top-2 rounded-full bg-white p-1.5 opacity-0 shadow-sm transition-opacity hover:bg-gray-100 group-hover:opacity-100"
                      aria-label="Delete photo"
                    >
                      <X className="h-4 w-4 text-gray-700" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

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
            disabled={!hasEnoughPhotos || savingStep}
            className="bg-[#8B4513] px-8 text-white hover:bg-[#6B3410] disabled:opacity-50"
          >
            {savingStep ? (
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
