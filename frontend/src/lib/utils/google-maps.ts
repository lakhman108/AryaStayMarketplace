/**
 * Google Maps Utilities
 * Load and manage Google Maps API
 * Following rulebook: No console.log, proper error handling
 */

import { env } from '@/lib/env';

const GOOGLE_MAPS_API_KEY = env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const GOOGLE_MAPS_SCRIPT_ID = 'google-maps-script';

export interface PlaceResult {
  address: string;
  latitude: number;
  longitude: number;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  formattedAddress: string;
}

declare global {
  interface Window {
    google?: {
      maps: {
        Geocoder: new () => {
          geocode: (
            request: { address?: string; location?: { lat: number; lng: number } },
            callback: (
              results: Array<{
                formatted_address: string;
                geometry: { location: { lat: () => number; lng: () => number } };
                address_components?: Array<{
                  long_name: string;
                  types: string[];
                }>;
              }> | null,
              status: string
            ) => void
          ) => void;
        };
      };
    };
  }
}

/**
 * Load Google Maps script
 */
export const loadGoogleMapsScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.google?.maps) {
      resolve();
      return;
    }

    const existingScript = document.getElementById(GOOGLE_MAPS_SCRIPT_ID);
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve());
      existingScript.addEventListener('error', () => reject(new Error('Failed to load Google Maps')));
      return;
    }

    const script = document.createElement('script');
    script.id = GOOGLE_MAPS_SCRIPT_ID;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.addEventListener('load', () => resolve());
    script.addEventListener('error', () => reject(new Error('Failed to load Google Maps')));

    document.head.appendChild(script);
  });
};

/**
 * Geocode address to coordinates
 */
export const geocodeAddress = (address: string): Promise<PlaceResult> => {
  return new Promise((resolve, reject) => {
    if (!window.google?.maps) {
      reject(new Error('Google Maps not loaded'));
      return;
    }

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const result = results[0];
        const location = result.geometry.location;
        
        const placeResult: PlaceResult = {
          address,
          latitude: location.lat(),
          longitude: location.lng(),
          formattedAddress: result.formatted_address,
        };

        result.address_components?.forEach((component) => {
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

        resolve(placeResult);
      } else {
        reject(new Error('Geocoding failed'));
      }
    });
  });
};

/**
 * Reverse geocode coordinates to address
 */
export const reverseGeocode = (latitude: number, longitude: number): Promise<PlaceResult> => {
  return new Promise((resolve, reject) => {
    if (!window.google?.maps) {
      reject(new Error('Google Maps not loaded'));
      return;
    }

    const geocoder = new window.google.maps.Geocoder();
    const latlng = { lat: latitude, lng: longitude };

    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const result = results[0];
        
        const placeResult: PlaceResult = {
          address: result.formatted_address,
          latitude,
          longitude,
          formattedAddress: result.formatted_address,
        };

        result.address_components?.forEach((component) => {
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

        resolve(placeResult);
      } else {
        reject(new Error('Reverse geocoding failed'));
      }
    });
  });
};
