'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import Script from 'next/script';
import { env } from '@/lib/env';

interface GoogleMapsContextValue {
  isLoaded: boolean;
  loadError: Error | null;
}

const GoogleMapsContext = createContext<GoogleMapsContextValue>({
  isLoaded: false,
  loadError: null,
});

export const useGoogleMaps = () => useContext(GoogleMapsContext);

interface GoogleMapsProviderProps {
  children: ReactNode;
}

export function GoogleMapsProvider({ children }: GoogleMapsProviderProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<Error | null>(null);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setLoadError(new Error('Failed to load Google Maps'));
  };

  return (
    <GoogleMapsContext.Provider value={{ isLoaded, loadError }}>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
        strategy="afterInteractive"
        onLoad={handleLoad}
        onError={handleError}
      />
      {children}
    </GoogleMapsContext.Provider>
  );
}
