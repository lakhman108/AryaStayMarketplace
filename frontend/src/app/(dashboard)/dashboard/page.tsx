'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useUserPropertyListings } from '@/hooks/use-property';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: propertiesData, isLoading } = useUserPropertyListings(1, 1);

  useEffect(() => {
    if (isLoading) return;

    // Check if user is a host
    const isHost = user?.roles?.includes('host');

    if (isHost && propertiesData?.getUserPropertyListings?.data) {
      const properties = propertiesData.getUserPropertyListings.data.properties;
      
      // Check if there's a draft property
      const draftProperty = properties?.find((p) => p?.pro_status === 'draft');
      
      if (draftProperty) {
        // Redirect to continue the draft
        router.replace(`/become-a-host/${draftProperty.pro_id}/chapter-about-your-place`);
        return;
      }
    }

    // Default redirect to profile
    router.replace('/dashboard/profile');
  }, [router, user, propertiesData, isLoading]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  );
}
