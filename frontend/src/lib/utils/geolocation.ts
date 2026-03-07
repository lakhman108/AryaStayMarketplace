/**
 * Geolocation Utilities
 * Handle device location with proper error handling
 * Following rulebook: No console.log, proper error handling
 */

export interface GeolocationPosition {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface GeolocationError {
  code: 'PERMISSION_DENIED' | 'POSITION_UNAVAILABLE' | 'TIMEOUT' | 'UNKNOWN';
  message: string;
}

const LOCATION_STORAGE_KEY = 'user_location';

/**
 * Get user's current location from device
 */
export const getCurrentPosition = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({
        code: 'POSITION_UNAVAILABLE',
        message: 'Geolocation is not supported by your browser',
      } as GeolocationError);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location: GeolocationPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        
        // Persist to localStorage
        saveLocationToStorage(location);
        
        resolve(location);
      },
      (error) => {
        let errorCode: GeolocationError['code'] = 'UNKNOWN';
        let errorMessage = 'An unknown error occurred';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorCode = 'PERMISSION_DENIED';
            errorMessage = 'Location permission denied. Please enable location access in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorCode = 'POSITION_UNAVAILABLE';
            errorMessage = 'Location information is unavailable. Please try again.';
            break;
          case error.TIMEOUT:
            errorCode = 'TIMEOUT';
            errorMessage = 'Location request timed out. Please try again.';
            break;
        }

        reject({ code: errorCode, message: errorMessage } as GeolocationError);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};

/**
 * Save location to localStorage
 */
export const saveLocationToStorage = (location: GeolocationPosition): void => {
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
  } catch {
    // Silently fail if localStorage is not available
  }
};

/**
 * Get location from localStorage
 */
export const getLocationFromStorage = (): GeolocationPosition | null => {
  try {
    const stored = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as GeolocationPosition;
    }
  } catch {
    // Silently fail if localStorage is not available or data is corrupted
  }
  return null;
};

/**
 * Clear location from localStorage
 */
export const clearLocationFromStorage = (): void => {
  try {
    localStorage.removeItem(LOCATION_STORAGE_KEY);
  } catch {
    // Silently fail
  }
};
