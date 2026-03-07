'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

interface PropertyListingCardProps {
  property: {
    pro_id: number;
    pro_title?: string | null;
    pro_description?: string | null;
    pro_property_type?: string | null;
    pro_status?: string | null;
    base_price?: string | null;
    currency?: string | null;
    location?: {
      proloc_city?: string | null;
      proloc_state?: string | null;
      proloc_country?: string | null;
      proloc_address_line1?: string | null;
    } | null;
    firstPhoto?: {
      pro_pho_id?: number | null;
      pro_pho_name?: string | null;
      image_url?: string | null;
    } | null;
  };
}

export function PropertyListingCard({ property }: PropertyListingCardProps) {
  const {
    pro_id,
    pro_title,
    pro_description,
    base_price,
    currency,
    location,
    firstPhoto,
    pro_status,
  } = property;

  // Format location string
  const locationString = location
    ? [location.proloc_city, location.proloc_state, location.proloc_country]
        .filter(Boolean)
        .join(', ')
    : 'Location not set';

  // Format price
  const priceString = base_price
    ? `${currency || 'INR'} ${parseFloat(base_price).toFixed(2)}`
    : 'Price not set';

  // Truncate description
  const truncatedDescription = pro_description
    ? pro_description.length > 120
      ? `${pro_description.substring(0, 120)}...`
      : pro_description
    : 'No description available';

  return (
    <Link
      href={`/dashboard/properties/${pro_id}`}
      className="group block overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        {firstPhoto?.image_url ? (
          <Image
            src={firstPhoto.image_url}
            alt={pro_title || 'Property image'}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            <svg
              className="h-16 w-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
        
        {/* Status Badge */}
        {pro_status && (
          <div className="absolute right-2 top-2">
            <span
              className={`rounded-full px-2 py-1 text-xs font-medium ${
                pro_status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : pro_status === 'draft'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
              }`}
            >
              {pro_status.charAt(0).toUpperCase() + pro_status.slice(1)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-gray-900 line-clamp-1">
          {pro_title || 'Untitled Property'}
        </h3>

        {/* Location */}
        <div className="mb-2 flex items-center text-sm text-gray-600">
          <MapPin className="mr-1 h-4 w-4" />
          <span className="line-clamp-1">{locationString}</span>
        </div>

        {/* Description */}
        <p className="mb-3 text-sm text-gray-600 line-clamp-2">
          {truncatedDescription}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <span className="text-lg font-bold text-gray-900">{priceString}</span>
          <span className="text-sm text-gray-500">per night</span>
        </div>
      </div>
    </Link>
  );
}
