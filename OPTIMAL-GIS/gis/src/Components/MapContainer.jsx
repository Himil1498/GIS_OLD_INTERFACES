import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { Box, CircularProgress } from '@mui/material';
import useGoogleMapsLazy from '../hooks/useGoogleMapsLazy';

const MapContainer = memo(({
  center = { lat: 22.5, lng: 78.9 },
  zoom = 5,
  onMapLoad,
  children,
  ...props
}) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const resizeObserverRef = useRef(null);
  const { isLoaded, error } = useGoogleMapsLazy(process.env.REACT_APP_GOOGLE_MAPS_API_KEY);
  
  // Memoize the center object to prevent unnecessary re-renders
  const memoizedCenter = useMemo(() => ({
    lat: parseFloat(center.lat),
    lng: parseFloat(center.lng)
  }), [center.lat, center.lng]);

  // Initialize map with optimized settings
  useEffect(() => {
    if (!isLoaded || !mapRef.current || !window.google) return;

    // Optimized map options
    const mapOptions = {
      center: memoizedCenter,
      zoom,
      gestureHandling: 'greedy',
      mapTypeId: window.google.maps.MapTypeId.HYBRID,
      disableDefaultUI: true, // Disable default UI for better performance
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }]
        }
      ]
    };

    const mapInstance = new window.google.maps.Map(mapRef.current, mapOptions);
    setMap(mapInstance);
    
    // Notify parent component that map is loaded
    if (onMapLoad) {
      onMapLoad(mapInstance);
    }

    // Clean up
    return () => {
      if (mapInstance) {
        // Clear all listeners and references
        const google = window.google;
        google.maps.event.clearInstanceListeners(mapInstance);
        // Remove map from DOM
        const mapContainer = mapRef.current;
        if (mapContainer) {
          mapContainer.innerHTML = '';
        }
      }
    };
  }, [isLoaded, memoizedCenter, zoom, onMapLoad]);

  // Handle map center and zoom changes with debounce
  const debouncedUpdate = useCallback(
    debounce((mapInstance, newCenter, newZoom) => {
      if (mapInstance && newCenter) {
        mapInstance.setCenter(newCenter);
        mapInstance.setZoom(newZoom);
      }
    }, 100),
    []
  );

  // Update map center and zoom with debounce
  useEffect(() => {
    if (!map) return;
    debouncedUpdate(map, memoizedCenter, zoom);
  }, [map, memoizedCenter, zoom, debouncedUpdate]);

  // Handle window resize and container resize
  useEffect(() => {
    if (!map || !mapRef.current) return;

    const handleResize = () => {
      // Trigger map resize
      setTimeout(() => {
        if (map) {
          const center = map.getCenter();
          window.google.maps.event.trigger(map, 'resize');
          map.setCenter(center); // Maintain center after resize
        }
      }, 0);
    };

    // Create a ResizeObserver to detect container size changes
    if (window.ResizeObserver) {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      
      resizeObserverRef.current = new ResizeObserver(handleResize);
      resizeObserverRef.current.observe(mapRef.current);
    }

    // Also listen to window resize as a fallback
    window.addEventListener('resize', handleResize);

    // Initial trigger to ensure map is properly sized
    handleResize();

    // Cleanup
    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [map]);

  // Show loading state
  if (!isLoaded) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="400px"
        width="100%"
        bgcolor="background.paper"
      >
        <CircularProgress />
      </Box>
    );
  }

  // Show error state
  if (error) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="400px"
        width="100%"
        bgcolor="background.paper"
        color="error.main"
      >
        Failed to load map: {error.message}
      </Box>
    );
  }

  return (
    <Box
      ref={mapRef}
      component="div"
      sx={{
        width: '100%',
        height: '100%',
        minHeight: '400px',
        position: 'relative',
        '& .gm-style-iw': {
          maxWidth: '300px !important',
          '& > div': {
            maxHeight: '300px',
            overflow: 'auto !important',
          },
        },
      }}
      {...props}
    >
      {children && React.Children.map(children, child => 
        React.cloneElement(child, { map })
      )}
    </Box>
  );
});

export default MapContainer;
