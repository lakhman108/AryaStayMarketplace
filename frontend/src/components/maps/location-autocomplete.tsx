'use client';

import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { useGoogleMaps } from './google-maps-provider';
import type { PlaceResult } from '@/lib/utils/google-maps';

interface GoogleMapsAutocomplete {
  addListener: (event: string, handler: () => void) => void;
  getPlace: () => {
    formatted_address?: string;
    geometry?: {
      location: {
        lat: () => number;
        lng: () => number;
      };
    };
    address_components?: Array<{
      long_name: string;
      types: string[];
    }>;
  };
}

interface LocationAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onPlaceSelect: (place: PlaceResult) => void;
  placeholder?: string;
  className?: string;
}

export function LocationAutocomplete({
  value,
  onChange,
  onPlaceSelect,
  placeholder = 'Enter your address',
  className,
}: LocationAutocompleteProps) {
  const { isLoaded } = useGoogleMaps();
  const inputRef = useRef<HTMLInputElement>(null);
  const [autocomplete, setAutocomplete] = useState<GoogleMapsAutocomplete | null>(null);

  useEffect(() => {
    if (!isLoaded || !inputRef.current || autocomplete || !window.google?.maps) return;

    const AutocompleteConstructor = (window.google.maps as unknown as {
      places: {
        Autocomplete: new (
          input: HTMLInputElement,
          options: { types: string[]; fields: string[] }
        ) => GoogleMapsAutocomplete;
      };
    }).places.Autocomplete;

    const autocompleteInstance = new AutocompleteConstructor(inputRef.current, {
      types: ['address'],
      fields: ['address_components', 'formatted_address', 'geometry'],
    });

    autocompleteInstance.addListener('place_changed', () => {
      const place = autocompleteInstance.getPlace();

      if (!place.geometry?.location) return;

      const placeResult: PlaceResult = {
        address: place.formatted_address || '',
        latitude: place.geometry.location.lat(),
        longitude: place.geometry.location.lng(),
        formattedAddress: place.formatted_address || '',
      };

      place.address_components?.forEach((component: { long_name: string; types: string[] }) => {
        if (component.types.includes('locality')) {
          placeResult.city = component.long_name;
        }
        if (component.types.includes('administrative_area_level_1')) {
          placeResult.state = component.long_name;
        }
        if (component.types.includes('country')) {
          placeResult.country = component.long_name;
        }
        if (component.types.includes('postal_code')) {
          placeResult.postalCode = component.long_name;
        }
      });

      onPlaceSelect(placeResult);
    });

    setAutocomplete(autocompleteInstance);
  }, [isLoaded, autocomplete, onPlaceSelect]);

  return (
    <Input
      ref={inputRef}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={className}
      disabled={!isLoaded}
    />
  );
}
