'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '@/services/property.service';
import { CheckCircle, Home, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertySuccessPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = Number(params.propertyId);
  const [countdown, setCountdown] = useState(10);

  const { data: spaceData } = useQuery({
    queryKey: ['propertySpaceDetails', propertyId],
    queryFn: () => PropertyService.getPropertySpaceDetails({ propertyId }),
  });

  const { data: imagesData } = useQuery({
    queryKey: ['propertyImages', propertyId],
    queryFn: () => PropertyService.getPropertyImages({ propertyId }),
  });

  const property = spaceData?.getPropertySpaceDetails?.data;
  const images = imagesData?.getPropertyImages?.data || [];
  const firstImage = images[0];

  // Countdown and auto-redirect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4">
      <div className="w-full max-w-2xl">
        {/* Success Icon */}
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-green-100 p-6">
            <CheckCircle className="h-20 w-20 text-green-600" />
          </div>
        </div>

        {/* Success Message */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Congratulations! 🎉
          </h1>
          <p className="text-xl text-gray-600">
            Your property listing has been created successfully
          </p>
        </div>

        {/* Property Card */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
          {/* Property Image */}
          {firstImage?.image_url && (
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={firstImage.image_url}
                alt={property?.title || 'Property'}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          )}

          {/* Property Info */}
          <div className="p-6">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              {property?.title || 'Your Property'}
            </h2>
            {property?.description?.pro_description && (
              <p className="mb-4 text-gray-600 line-clamp-2">
                {property.description.pro_description}
              </p>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Home className="h-4 w-4" />
              <span>
                {property?.property_details?.pro_property_type || 'Property'}
              </span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            What&apos;s Next?
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                1
              </div>
              <div>
                <p className="font-medium text-gray-900">Review Your Listing</p>
                <p className="text-sm text-gray-600">
                  Make sure all details are accurate and complete
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                2
              </div>
              <div>
                <p className="font-medium text-gray-900">Publish Your Property</p>
                <p className="text-sm text-gray-600">
                  Set your property status to &quot;active&quot; to start receiving bookings
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                3
              </div>
              <div>
                <p className="font-medium text-gray-900">Manage Bookings</p>
                <p className="text-sm text-gray-600">
                  Track reservations and communicate with guests
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/dashboard"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Go to Dashboard
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href={`/dashboard/properties/${propertyId}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            View Property Details
          </Link>
        </div>

        {/* Auto-redirect Notice */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Redirecting to dashboard in {countdown} seconds...
        </div>
      </div>
    </div>
  );
}
