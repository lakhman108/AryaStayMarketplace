'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LocationAutocomplete } from '@/components/maps/location-autocomplete';
import { MapDisplay } from '@/components/maps/map-display';
import { useGoogleMaps } from '@/components/maps/google-maps-provider';
import { useSaveListingStep } from '@/hooks/use-property';
import { Alert } from '@/components/ui/alert';
import { ArrowLeft, Loader2, MapPin, AlertCircle } from 'lucide-react';
import { ListingStep } from '@/lib/graphql/queries/property';
import type { PlaceResult } from '@/lib/utils/google-maps';

interface AddressFields {
  houseNo: string;
  street: string;
  apartment: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  latitude: number;
  longitude: number;
}

export default function LocationPage({
  params,
}: {
  params: Promise<{ propertyId: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const propertyId = parseInt(resolvedParams.propertyId);
  
  const [searchAddress, setSearchAddress] = useState('');
  const [addressFields, setAddressFields] = useState<AddressFields | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { mutate: saveStep, isPending, error } = useSaveListingStep();
  const { isLoaded, loadError } = useGoogleMaps();

  const handlePlaceSelect = (place: PlaceResult) => {
    setAddressFields({
      houseNo: '',
      street: place.address || '',
      apartment: '',
      city: place.city || '',
      state: place.state || '',
      postalCode: place.postalCode || '',
      country: place.country || '',
      latitude: place.latitude,
      longitude: place.longitude,
    });
  };

  const handleBack = () => {
    router.push(`/become-a-host/${propertyId}/privacy-type`);
  };

  const handleNext = () => {
    if (!addressFields) {
      return;
    }

    const fullStreetAddress = addressFields.houseNo
      ? `${addressFields.houseNo}, ${addressFields.street}`
      : addressFields.street;

    saveStep({
      propertyId,
      step: ListingStep.Location,
      payload: {
        location: {
          address_line1: fullStreetAddress,
          address_line2: addressFields.apartment,
          city: addressFields.city,
          state: addressFields.state,
          country: addressFields.country,
          postal_code: addressFields.postalCode,
          latitude: addressFields.latitude,
          longitude: addressFields.longitude,
        },
      },
    });
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          const { reverseGeocode } = await import('@/lib/utils/google-maps');
          const result = await reverseGeocode(latitude, longitude);
          setAddressFields({
            houseNo: '',
            street: result.address || '',
            apartment: '',
            city: result.city || '',
            state: result.state || '',
            postalCode: result.postalCode || '',
            country: result.country || '',
            latitude: result.latitude,
            longitude: result.longitude,
          });
          setSearchAddress(result.formattedAddress);
        } catch {
          setAddressFields({
            houseNo: '',
            street: `${latitude}, ${longitude}`,
            apartment: '',
            city: '',
            state: '',
            postalCode: '',
            country: 'Unknown',
            latitude,
            longitude,
          });
          setSearchAddress(`${latitude}, ${longitude}`);
        }
        setIsGettingLocation(false);
      },
      () => {
        setIsGettingLocation(false);
      }
    );
  };

  const isFormValid = addressFields && addressFields.street && addressFields.country;

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-gray-600">Step 4</p>
        <h1 className="text-3xl font-bold text-gray-900">
          Where&apos;s your place located?
        </h1>
        <p className="mt-2 text-gray-600">
          Your address is only shared with guests after they&apos;ve made a reservation.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          {error instanceof Error ? error.message : 'Failed to save location'}
        </Alert>
      )}

      {loadError && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <div className="ml-2">
            <p className="font-semibold">Google Maps failed to load</p>
            <p className="text-sm">
              If you&apos;re using Brave browser, please disable Shields for localhost.
              Or try using Chrome/Firefox for development.
            </p>
          </div>
        </Alert>
      )}

      <div className="mb-4">
        <LocationAutocomplete
          value={searchAddress}
          onChange={setSearchAddress}
          onPlaceSelect={handlePlaceSelect}
          placeholder="Enter your address"
        />
      </div>

      <div className="mb-8">
        <Button
          variant="outline"
          onClick={handleUseCurrentLocation}
          disabled={isGettingLocation || !isLoaded}
          className="gap-2"
        >
          {isGettingLocation ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Getting location...
            </>
          ) : (
            <>
              <MapPin className="h-4 w-4" />
              Use current location
            </>
          )}
        </Button>
      </div>

      {addressFields && (
        <>
          <div className="mb-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Block / House No. (optional)
                </label>
                <Input
                  value={addressFields.houseNo}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, houseNo: e.target.value })
                  }
                  placeholder="Block 15"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Street address
                </label>
                <Input
                  value={addressFields.street}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, street: e.target.value })
                  }
                  placeholder="Main Street"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Apartment, suite, etc. (optional)
              </label>
              <Input
                value={addressFields.apartment}
                onChange={(e) =>
                  setAddressFields({ ...addressFields, apartment: e.target.value })
                }
                placeholder="Apt 4B"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  City
                </label>
                <Input
                  value={addressFields.city}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, city: e.target.value })
                  }
                  placeholder="City"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  State / Province
                </label>
                <Input
                  value={addressFields.state}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, state: e.target.value })
                  }
                  placeholder="State"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Postal code
                </label>
                <Input
                  value={addressFields.postalCode}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, postalCode: e.target.value })
                  }
                  placeholder="12345"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Country
                </label>
                <Input
                  value={addressFields.country}
                  onChange={(e) =>
                    setAddressFields({ ...addressFields, country: e.target.value })
                  }
                  placeholder="Country"
                />
              </div>
            </div>
          </div>

          {isLoaded && (
            <div className="mb-8">
              <MapDisplay
                latitude={addressFields.latitude}
                longitude={addressFields.longitude}
                zoom={15}
                className="h-96 w-full rounded-lg"
              />
            </div>
          )}
        </>
      )}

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
            disabled={!isFormValid || isPending}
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
