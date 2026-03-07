'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '@/services/property.service';
import { ArrowLeft, Edit, MapPin, Home } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = Number(params.propertyId);

  const { data: progressData, isLoading: progressLoading } = useQuery({
    queryKey: ['propertyProgress', propertyId],
    queryFn: () => PropertyService.getPropertyProgress({ propertyId }),
  });

  const { data: spaceData, isLoading: spaceLoading } = useQuery({
    queryKey: ['propertySpaceDetails', propertyId],
    queryFn: () => PropertyService.getPropertySpaceDetails({ propertyId }),
  });

  const { data: locationData, isLoading: locationLoading } = useQuery({
    queryKey: ['propertyLocation', propertyId],
    queryFn: () => PropertyService.getPropertyLocation({ propertyId }),
  });

  const { data: pricingData, isLoading: pricingLoading } = useQuery({
    queryKey: ['propertyPricing', propertyId],
    queryFn: () => PropertyService.getPropertyPricing({ propertyId }),
  });

  const { data: imagesData, isLoading: imagesLoading } = useQuery({
    queryKey: ['propertyImages', propertyId],
    queryFn: () => PropertyService.getPropertyImages({ propertyId }),
  });

  const isLoading = progressLoading || spaceLoading || locationLoading || pricingLoading || imagesLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const property = spaceData?.getPropertySpaceDetails?.data;
  const location = locationData?.getPropertyLocation?.data;
  const pricing = pricingData?.getPropertyPricing?.data;
  const images = (imagesData?.getPropertyImages?.data || []).filter((img): img is NonNullable<typeof img> => img !== null);
  const progress = progressData?.getPropertyProgress?.data;

  const locationString = location
    ? [location.proloc_city, location.proloc_state, location.proloc_country]
        .filter(Boolean)
        .join(', ')
    : 'Location not set';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>
          <Link
            href={`/become-a-host/${propertyId}/chapter-about-your-place`}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <Edit className="h-5 w-5" />
            Edit Property
          </Link>
        </div>

        {/* Property Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {property?.title || 'Untitled Property'}
          </h1>
          <div className="mt-2 flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{locationString}</span>
            </div>
            {property?.property_details?.pro_property_type && (
              <div className="flex items-center gap-1">
                <Home className="h-4 w-4" />
                <span>{property.property_details.pro_property_type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Images Grid */}
        {images.length > 0 && (
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <div
                key={image.pro_pho_id}
                className="relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={image.image_url || ''}
                  alt={image.pro_pho_caption || 'Property image'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        )}

        {/* Details Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Description */}
          {property?.description?.pro_description && (
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Description</h2>
              <p className="text-gray-600">{property.description.pro_description}</p>
            </div>
          )}

          {/* Pricing */}
          {pricing && (
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Pricing</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Base Price</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {pricing.currency} {pricing.base_price}
                  </span>
                </div>
                {pricing.cleaning_fee && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Cleaning Fee</span>
                    <span className="text-gray-900">
                      {pricing.currency} {pricing.cleaning_fee}
                    </span>
                  </div>
                )}
                {pricing.service_fee && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Service Fee</span>
                    <span className="text-gray-900">
                      {pricing.currency} {pricing.service_fee}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Property Details */}
          {property?.property_details && (
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Property Details</h2>
              <div className="space-y-2">
                {property.property_details.pro_property_size && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size</span>
                    <span className="text-gray-900">
                      {property.property_details.pro_property_size}{' '}
                      {property.property_details.pro_size_unit}
                    </span>
                  </div>
                )}
                {property.property_details.pro_year_built && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Year Built</span>
                    <span className="text-gray-900">
                      {property.property_details.pro_year_built}
                    </span>
                  </div>
                )}
                {property.property_details.pro_total_floors && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Floors</span>
                    <span className="text-gray-900">
                      {property.property_details.pro_total_floors}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Progress */}
          {progress && (
            <div className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Listing Progress</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      progress.pro_status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : progress.pro_status === 'draft'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {progress.pro_status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed Steps</span>
                  <span className="text-gray-900">
                    {progress.completed_count} / {progress.total_steps}
                  </span>
                </div>
                <div className="mt-4">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full bg-blue-600 transition-all"
                      style={{
                        width: `${((progress.completed_count || 0) / (progress.total_steps || 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
