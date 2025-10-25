import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Point-in-polygon algorithm for complex polygons
const pointInPolygon = (point: [number, number], polygon: number[][]): boolean => {
  const [x, y] = point;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];

    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }

  return inside;
};

// Check point against MultiPolygon (India has multiple islands)
// GeoJSON MultiPolygon structure: [[[ring1], [ring2]], [[polygon2]]]
const pointInMultiPolygon = (point: [number, number], multiPolygon: number[][][][]): boolean => {
  for (const polygon of multiPolygon) {
    for (const ring of polygon) {
      if (pointInPolygon(point, ring)) {
        return true;
      }
    }
  }
  return false;
};

// Extract coordinates from GeoJSON geometry
// Polygon: [[[coordinates]]]
// MultiPolygon: [[[[coordinates]]]]
const extractCoordinatesFromGeometry = (geometry: any): number[][][][] => {
  if (geometry.type === 'Polygon') {
    return [geometry.coordinates];
  } else if (geometry.type === 'MultiPolygon') {
    return geometry.coordinates;
  }
  return [];
};

interface GeofencingContextType {
  // Boundary data
  indiaBoundary: any | null;
  isLoaded: boolean;
  isLoading: boolean;
  error: string | null;

  // Restriction control
  restrictionsEnabled: boolean;
  setRestrictionsEnabled: (enabled: boolean) => void;

  // Validation functions
  validatePoint: (lat: number, lng: number) => boolean;
  validatePoints: (points: Array<{ lat: number; lng: number }>) => boolean;
  validateLatLngPoints: (points: google.maps.LatLng[]) => boolean;

  // Map integration
  applyMapRestrictions: (map: google.maps.Map) => void;
  getIndiaBounds: () => google.maps.LatLngBounds | null;
  showBoundaryOnMap: (map: google.maps.Map, options?: { color?: string; opacity?: number }) => google.maps.Polygon[];

  // Utility functions
  isPointInIndia: (lat: number, lng: number) => boolean;
  getViolationMessage: () => string;
}

const GeofencingContext = createContext<GeofencingContextType | undefined>(undefined);

export const GeofencingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [indiaBoundary, setIndiaBoundary] = useState<any | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mountTime] = useState(Date.now());

  // Restriction toggle state - persisted in localStorage
  const [restrictionsEnabled, setRestrictionsEnabledState] = useState(() => {
    const stored = localStorage.getItem('boundary_restrictions_enabled');
    return stored ? JSON.parse(stored) : true; // Default enabled for safety
  });

  // Wrapper function to update localStorage when restrictions change
  const setRestrictionsEnabled = useCallback((enabled: boolean) => {
    setRestrictionsEnabledState(enabled);
    localStorage.setItem('boundary_restrictions_enabled', JSON.stringify(enabled));

    // Emit event for components to listen to
    const event = new CustomEvent('boundaryRestrictionsChanged', {
      detail: { enabled }
    });
    window.dispatchEvent(event);
  }, []);

  // Load India boundary data from GeoJSON
  useEffect(() => {
    const loadIndiaBoundary = async () => {
      if (isLoading || isLoaded) return;

      setIsLoading(true);
      setError(null);

      try {
        console.log('🔄 Loading India boundary data...');

        // Load the GeoJSON file from public folder
        const response = await fetch('/india-boundary.geojson');

        if (!response.ok) {
          throw new Error(`Failed to load boundary data: ${response.status} ${response.statusText}`);
        }

        const boundaryData = await response.json();

        // Validate GeoJSON structure
        if (!boundaryData.features || !Array.isArray(boundaryData.features)) {
          throw new Error('Invalid GeoJSON structure: missing features array');
        }

        if (boundaryData.features.length === 0) {
          throw new Error('Invalid GeoJSON structure: no features found');
        }

        setIndiaBoundary(boundaryData);
        setIsLoaded(true);

        console.log('✅ India boundary data loaded successfully');
        console.log(`📊 Loaded ${boundaryData.features.length} boundary features`);

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error loading boundary data';
        setError(errorMessage);
        console.error('❌ Failed to load India boundary data:', errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    loadIndiaBoundary();
  }, [isLoading, isLoaded]);

  // Main validation function for point in India
  const validatePoint = useCallback((lat: number, lng: number): boolean => {
    // If restrictions are disabled, allow all points
    if (!restrictionsEnabled) {
      console.log(`🔓 Boundary restrictions disabled - allowing point: lat=${lat}, lng=${lng}`);
      return true;
    }

    if (!isLoaded || !indiaBoundary) {
      const timeSinceMount = Date.now() - mountTime;
      const gracePeriod = 10000; // 10 seconds grace period

      if (timeSinceMount < gracePeriod && isLoading) {
        console.warn(`⚠️ Geofencing validation attempted during loading (${timeSinceMount}ms) - allowing point during grace period`);
        return true; // Allow points during initial loading grace period
      } else {
        console.error('❌ Geofencing validation failed: boundary data not available after grace period');
        return false; // Block points if data hasn't loaded within grace period
      }
    }

    // Validate input coordinates
    if (typeof lat !== 'number' || typeof lng !== 'number') {
      console.warn('⚠️ Invalid coordinate types provided to validatePoint');
      return false;
    }

    if (isNaN(lat) || isNaN(lng)) {
      console.warn('⚠️ NaN coordinates provided to validatePoint');
      return false;
    }

    // Basic bounds check for performance (rough India bounds)
    if (lat < 6 || lat > 38 || lng < 68 || lng > 98) {
      console.log(`🚫 Point rejected by bounds check: lat=${lat}, lng=${lng}`);
      return false;
    }

    try {
      // Check against all features in the GeoJSON
      for (const feature of indiaBoundary.features) {
        const coordinates = extractCoordinatesFromGeometry(feature.geometry);

        // Point format: [longitude, latitude] for GeoJSON
        const point: [number, number] = [lng, lat];

        if (pointInMultiPolygon(point, coordinates)) {
          console.log(`✅ Point validated inside India: lat=${lat}, lng=${lng}`);
          return true;
        }
      }

      console.log(`🚫 Point rejected by polygon check: lat=${lat}, lng=${lng}`);
      return false;
    } catch (err) {
      console.error('❌ Error in point validation:', err);
      return false;
    }
  }, [isLoaded, indiaBoundary, mountTime, isLoading, restrictionsEnabled]);

  // Validate multiple points
  const validatePoints = useCallback((points: Array<{ lat: number; lng: number }>): boolean => {
    if (!points || points.length === 0) return true;

    return points.every(point => validatePoint(point.lat, point.lng));
  }, [validatePoint]);

  // Validate Google Maps LatLng points
  const validateLatLngPoints = useCallback((points: google.maps.LatLng[]): boolean => {
    if (!points || points.length === 0) return true;

    return points.every(point => validatePoint(point.lat(), point.lng()));
  }, [validatePoint]);

  // Apply restrictions to Google Maps instance
  const applyMapRestrictions = useCallback((map: google.maps.Map) => {
    if (!isLoaded || !indiaBoundary) {
      console.warn('⚠️ Cannot apply map restrictions: boundary data not loaded');
      return;
    }

    try {
      // Calculate bounds from GeoJSON data
      let minLat = Infinity, maxLat = -Infinity;
      let minLng = Infinity, maxLng = -Infinity;

      for (const feature of indiaBoundary.features) {
        const coordinates = extractCoordinatesFromGeometry(feature.geometry);

        for (const polygon of coordinates) {
          for (const ring of polygon) {
            for (const [lng, lat] of ring) {
              minLat = Math.min(minLat, lat);
              maxLat = Math.max(maxLat, lat);
              minLng = Math.min(minLng, lng);
              maxLng = Math.max(maxLng, lng);
            }
          }
        }
      }

      // Apply restriction to map
      const bounds = new google.maps.LatLngBounds(
        new google.maps.LatLng(minLat, minLng),
        new google.maps.LatLng(maxLat, maxLng)
      );

      map.setOptions({
        restriction: {
          latLngBounds: bounds,
          strictBounds: true
        }
      });

      console.log('✅ Map restrictions applied successfully');
    } catch (err) {
      console.error('❌ Error applying map restrictions:', err);
    }
  }, [isLoaded, indiaBoundary]);

  // Get India bounds for map operations
  const getIndiaBounds = useCallback((): google.maps.LatLngBounds | null => {
    if (!isLoaded || !indiaBoundary) return null;

    try {
      let minLat = Infinity, maxLat = -Infinity;
      let minLng = Infinity, maxLng = -Infinity;

      for (const feature of indiaBoundary.features) {
        const coordinates = extractCoordinatesFromGeometry(feature.geometry);

        for (const polygon of coordinates) {
          for (const ring of polygon) {
            for (const [lng, lat] of ring) {
              minLat = Math.min(minLat, lat);
              maxLat = Math.max(maxLat, lat);
              minLng = Math.min(minLng, lng);
              maxLng = Math.max(maxLng, lng);
            }
          }
        }
      }

      return new google.maps.LatLngBounds(
        new google.maps.LatLng(minLat, minLng),
        new google.maps.LatLng(maxLat, maxLng)
      );
    } catch (err) {
      console.error('❌ Error calculating India bounds:', err);
      return null;
    }
  }, [isLoaded, indiaBoundary]);

  // Alias for consistency
  const isPointInIndia = useCallback((lat: number, lng: number): boolean => {
    return validatePoint(lat, lng);
  }, [validatePoint]);

  // Show India boundary on map
  const showBoundaryOnMap = useCallback((
    map: google.maps.Map,
    options: { color?: string; opacity?: number } = {}
  ): google.maps.Polygon[] => {
    if (!isLoaded || !indiaBoundary) {
      console.warn('⚠️ Cannot show boundary: boundary data not loaded');
      return [];
    }

    const { color = '#FF6B35', opacity = 0.3 } = options;
    const polygons: google.maps.Polygon[] = [];

    try {
      for (const feature of indiaBoundary.features) {
        const coordinates = extractCoordinatesFromGeometry(feature.geometry);

        for (const polygon of coordinates) {
          // Convert coordinates to Google Maps format
          const paths = polygon.map(ring =>
            ring.map(([lng, lat]) => ({ lat, lng }))
          );

          const googlePolygon = new google.maps.Polygon({
            paths,
            strokeColor: color,
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: color,
            fillOpacity: opacity,
            map: map,
            clickable: false,
            zIndex: 1
          });

          polygons.push(googlePolygon);
        }
      }

      console.log(`✅ India boundary displayed on map (${polygons.length} polygons)`);
      return polygons;
    } catch (err) {
      console.error('❌ Error showing boundary on map:', err);
      return [];
    }
  }, [isLoaded, indiaBoundary]);

  // Get violation message
  const getViolationMessage = useCallback((): string => {
    return 'This location is outside India\'s geographical boundary. Please select a location within India.';
  }, []);

  const value: GeofencingContextType = {
    indiaBoundary,
    isLoaded,
    isLoading,
    error,
    restrictionsEnabled,
    setRestrictionsEnabled,
    validatePoint,
    validatePoints,
    validateLatLngPoints,
    applyMapRestrictions,
    getIndiaBounds,
    showBoundaryOnMap,
    isPointInIndia,
    getViolationMessage
  };

  return (
    <GeofencingContext.Provider value={value}>
      {children}
    </GeofencingContext.Provider>
  );
};

// Custom hook to use geofencing
export const useGeofencing = (): GeofencingContextType => {
  const context = useContext(GeofencingContext);
  if (context === undefined) {
    throw new Error('useGeofencing must be used within a GeofencingProvider');
  }
  return context;
};

// Export the context for direct access if needed
export { GeofencingContext };