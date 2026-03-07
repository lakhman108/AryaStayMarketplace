'use client';

import { useEffect, useRef } from 'react';
import { useGoogleMaps } from './google-maps-provider';

interface GoogleMap {
  setCenter: (position: { lat: number; lng: number }) => void;
}

interface GoogleMarker {
  setPosition: (position: { lat: number; lng: number }) => void;
}

interface MapDisplayProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

export function MapDisplay({
  latitude,
  longitude,
  zoom = 15,
  className = 'h-96 w-full rounded-lg',
}: MapDisplayProps) {
  const { isLoaded } = useGoogleMaps();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<GoogleMap | null>(null);
  const markerRef = useRef<GoogleMarker | null>(null);

  useEffect(() => {
    if (!isLoaded || !mapRef.current || !window.google?.maps) return;

    const position = { lat: latitude, lng: longitude };

    if (!mapInstanceRef.current) {
      const MapConstructor = (window.google.maps as unknown as {
        Map: new (
          element: HTMLElement,
          options: {
            center: { lat: number; lng: number };
            zoom: number;
            disableDefaultUI: boolean;
            zoomControl: boolean;
            mapTypeControl: boolean;
            streetViewControl: boolean;
            fullscreenControl: boolean;
          }
        ) => GoogleMap;
      }).Map;

      mapInstanceRef.current = new MapConstructor(mapRef.current, {
        center: position,
        zoom,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });
    }

    if (markerRef.current) {
      markerRef.current.setPosition(position);
      mapInstanceRef.current.setCenter(position);
    } else {
      const MarkerConstructor = (window.google.maps as unknown as {
        Marker: new (options: {
          position: { lat: number; lng: number };
          map: GoogleMap;
          title: string;
        }) => GoogleMarker;
      }).Marker;

      markerRef.current = new MarkerConstructor({
        position,
        map: mapInstanceRef.current,
        title: 'Property Location',
      });
    }
  }, [isLoaded, latitude, longitude, zoom]);

  if (!isLoaded) {
    return (
      <div className={`${className} flex items-center justify-center bg-gray-100`}>
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return <div ref={mapRef} className={className} />;
}
