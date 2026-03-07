'use client';

import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '@/services/property.service';
import { PropertyListingCard } from './property-listing-card';
import { Loader2 } from 'lucide-react';

interface PropertyListingsGridProps {
  page?: number;
  limit?: number;
}

export function PropertyListingsGrid({
  page = 1,
  limit = 10,
}: PropertyListingsGridProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['userPropertyListings', page, limit],
    queryFn: () => PropertyService.getUserPropertyListings({ page, limit }),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-red-600">Error loading properties</p>
          <p className="mt-2 text-sm text-gray-600">
            {error instanceof Error ? error.message : 'An unknown error occurred'}
          </p>
        </div>
      </div>
    );
  }

  const rawProperties = data?.getUserPropertyListings?.data?.properties || [];
  const pagination = data?.getUserPropertyListings?.data?.pagination;

  // Filter out null properties and ensure pro_id exists using type guard
  const properties = rawProperties.filter(
    (p): p is NonNullable<typeof p> & { pro_id: number } => 
      p !== null && typeof p.pro_id === 'number'
  );

  if (properties.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <svg
            className="mx-auto h-16 w-16 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">No properties yet</h3>
          <p className="mt-2 text-sm text-gray-600">
            Get started by creating your first property listing
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyListingCard key={property.pro_id} property={property} />
        ))}
      </div>

      {/* Pagination Info */}
      {pagination && (pagination.total ?? 0) > 0 && (
        <div className="mt-8 text-center text-sm text-gray-600">
          Showing {properties.length} of {pagination.total ?? 0} properties
          {(pagination.totalPages ?? 0) > 1 && (
            <span className="ml-2">
              (Page {pagination.currentPage} of {pagination.totalPages})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
