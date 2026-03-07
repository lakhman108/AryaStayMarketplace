'use client';

import { useAuth } from '@/hooks/use-auth';
import { useUserPropertyListings } from '@/hooks/use-property';
import { PropertyListingsGrid } from '@/components/property/property-listings-grid';
import Link from 'next/link';
import { Plus, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: propertiesData, isLoading } = useUserPropertyListings(1, 10);

  const isHost = user?.roles?.includes('host');
  const properties = propertiesData?.getUserPropertyListings?.data?.properties || [];
  const draftProperty = properties.find((p) => p?.pro_status === 'draft');

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user?.usr_first_name ? `, ${user.usr_first_name}` : ''}!
          </h1>
          <p className="mt-2 text-gray-600">
            {isHost ? 'Manage your property listings' : 'Your dashboard overview'}
          </p>
        </div>

        {/* Draft Property Alert */}
        {draftProperty && (
          <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-900">
                  You have an incomplete property listing
                </h3>
                <p className="mt-1 text-sm text-yellow-700">
                  {draftProperty.pro_title || 'Untitled Property'} - Continue where you left off
                </p>
                <Link
                  href={`/become-a-host/${draftProperty.pro_id}/chapter-about-your-place`}
                  className="mt-3 inline-block rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-700"
                >
                  Continue Setup
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Host Section */}
        {isHost ? (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Properties</h2>
              <Link
                href="/become-a-host"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
              >
                <Plus className="h-5 w-5" />
                Add New Property
              </Link>
            </div>
            <PropertyListingsGrid limit={12} />
          </div>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              Become a Host
            </h2>
            <p className="mt-2 text-gray-600">
              Start earning by listing your property on AryaStay
            </p>
            <Link
              href="/become-a-host"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-5 w-5" />
              List Your Property
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
