import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PropertyService } from '@/services/property.service';
import { useRouter } from 'next/navigation';

/**
 * Hook to get user's property listings
 */
export const useUserPropertyListings = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['properties', 'user', page, limit],
    queryFn: () => PropertyService.getUserPropertyListings({ page, limit }),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

/**
 * Hook to get property progress
 */
export const usePropertyProgress = (propertyId: number) => {
  return useQuery({
    queryKey: ['property', 'progress', propertyId],
    queryFn: () => PropertyService.getPropertyProgress({ propertyId }),
    enabled: !!propertyId,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

/**
 * Hook to create property draft
 */
export const useCreatePropertyDraft = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PropertyService.createPropertyDraft,
    onSuccess: (data) => {
      if (data?.createPropertyDraft?.success && data?.createPropertyDraft?.data) {
        const propertyId = data.createPropertyDraft.data.pro_id;
        const nextStep = data.createPropertyDraft.data.next_step;

        // Invalidate property listings
        queryClient.invalidateQueries({ queryKey: ['properties', 'user'] });

        // Redirect to first step
        if (nextStep) {
          const stepRoute = nextStep.toLowerCase().replace(/_/g, '-');
          router.push(`/become-a-host/${propertyId}/${stepRoute}`);
        }
      }
    },
  });
};

/**
 * Hook to save listing step
 */
export const useSaveListingStep = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PropertyService.saveListingStep,
    onSuccess: (data, variables) => {
      if (data?.saveListingStep?.success && data?.saveListingStep?.data) {
        const propertyId = variables.propertyId;
        const nextStep = data.saveListingStep.data.next_step;
        const status = data.saveListingStep.data.pro_status;

        // Invalidate property progress
        queryClient.invalidateQueries({ queryKey: ['property', 'progress', propertyId] });

        // If all steps completed, redirect to success page
        if (status === 'active') {
          router.push(`/become-a-host/${propertyId}/success`);
        } else if (nextStep) {
          // Redirect to next step
          const stepRoute = nextStep.toLowerCase().replace(/_/g, '-');
          router.push(`/become-a-host/${propertyId}/${stepRoute}`);
        }
      }
    },
  });
};

/**
 * Hook to get property space details
 */
export const usePropertySpaceDetails = (propertyId: number) => {
  return useQuery({
    queryKey: ['property', 'space-details', propertyId],
    queryFn: () => PropertyService.getPropertySpaceDetails({ propertyId }),
    enabled: !!propertyId,
  });
};

/**
 * Hook to get property location
 */
export const usePropertyLocation = (propertyId: number) => {
  return useQuery({
    queryKey: ['property', 'location', propertyId],
    queryFn: () => PropertyService.getPropertyLocation({ propertyId }),
    enabled: !!propertyId,
  });
};

/**
 * Hook to get property pricing
 */
export const usePropertyPricing = (propertyId: number) => {
  return useQuery({
    queryKey: ['property', 'pricing', propertyId],
    queryFn: () => PropertyService.getPropertyPricing({ propertyId }),
    enabled: !!propertyId,
  });
};

/**
 * Hook to get property images
 */
export const usePropertyImages = (propertyId: number) => {
  return useQuery({
    queryKey: ['property', 'images', propertyId],
    queryFn: () => PropertyService.getPropertyImages({ propertyId }),
    enabled: !!propertyId,
  });
};

/**
 * Hook to upload property image
 */
export const useUploadPropertyImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PropertyService.uploadPropertyImage,
    onSuccess: (data, variables) => {
      if (data?.uploadPropertyImage?.success) {
        // Invalidate property images
        queryClient.invalidateQueries({ 
          queryKey: ['property', 'images', variables.propertyId] 
        });
      }
    },
  });
};

/**
 * Hook to delete property image
 */
export const useDeletePropertyImage = (propertyId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PropertyService.deletePropertyImage,
    onSuccess: (data) => {
      if (data?.deletePropertyImage?.success) {
        // Invalidate property images
        queryClient.invalidateQueries({ 
          queryKey: ['property', 'images', propertyId] 
        });
      }
    },
  });
};
