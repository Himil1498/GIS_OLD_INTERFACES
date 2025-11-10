import { useState, useCallback } from 'react';

/**
 * Custom hook for managing map controls including zoom, location, and street view
 * Provides unified interface for all map control operations
 */
export const useMapControls = (mapRef, addLog) => {
  const [mapZoom, setMapZoom] = useState(6);
  const [streetViewOpen, setStreetViewOpen] = useState(false);
  const [liveCoordinates, setLiveCoordinates] = useState({
    lat: 20.5937,
    lng: 78.9629,
  });

  /**
   * Zoom in on the map
   */
  const handleZoomIn = useCallback(() => {
    if (mapRef.current?.map) {
      const currentZoom = mapRef.current.map.getZoom();
      const newZoom = Math.min(currentZoom + 1, 20);
      mapRef.current.map.setZoom(newZoom);
      setMapZoom(newZoom);
      addLog(`🔍 Zoomed in to level ${newZoom}`);
    }
  }, [mapRef, addLog]);

  /**
   * Zoom out on the map
   */
  const handleZoomOut = useCallback(() => {
    if (mapRef.current?.map) {
      const currentZoom = mapRef.current.map.getZoom();
      const newZoom = Math.max(currentZoom - 1, 1);
      mapRef.current.map.setZoom(newZoom);
      setMapZoom(newZoom);
      addLog(`🔍 Zoomed out to level ${newZoom}`);
    }
  }, [mapRef, addLog]);

  /**
   * Get user's current location and center map
   */
  const handleMyLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          if (mapRef.current?.map) {
            mapRef.current.map.setCenter({
              lat: latitude,
              lng: longitude,
            });
            mapRef.current.map.setZoom(15);
            setLiveCoordinates({ lat: latitude, lng: longitude });
            setMapZoom(15);
            addLog(`📍 Located at: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          }
        },
        (error) => {
          console.warn("Location not available:", error);
          addLog('❌ Location access denied or unavailable');
        }
      );
    } else {
      addLog('❌ Geolocation not supported by this browser');
    }
  }, [mapRef, addLog]);

  /**
   * Center map on India
   */
  const handleCenterIndia = useCallback(() => {
    if (mapRef.current?.map) {
      const indiaCenter = { lat: 20.5937, lng: 78.9629 };
      mapRef.current.map.setCenter(indiaCenter);
      mapRef.current.map.setZoom(6);
      setLiveCoordinates(indiaCenter);
      setMapZoom(6);
      addLog('🇮🇳 Centered map on India');
    }
  }, [mapRef, addLog]);

  /**
   * Toggle Street View
   */
  const handleStreetView = useCallback(() => {
    if (mapRef.current?.map) {
      try {
        const center = mapRef.current.map.getCenter();
        const lat = center.lat();
        const lng = center.lng();
        
        const streetViewService = new window.google.maps.StreetViewService();
        
        streetViewService.getPanorama({
          location: { lat, lng },
          radius: 50,
          source: window.google.maps.StreetViewSource.OUTDOOR
        }, (data, status) => {
          if (status === window.google.maps.StreetViewStatus.OK) {
            const streetView = mapRef.current.map.getStreetView();
            
            if (!streetViewOpen) {
              streetView.setOptions({
                position: data.location.latLng,
                pov: {
                  heading: 0,
                  pitch: 0
                },
                zoom: 1,
                visible: true,
                enableCloseButton: true,
                panControl: true,
                panControlOptions: {
                  position: window.google.maps.ControlPosition.LEFT_TOP
                },
                zoomControl: true,
                addressControl: true,
                linksControl: true,
                motionTracking: false,
                motionTrackingControl: false
              });
              
              const closeListener = streetView.addListener('visible_changed', () => {
                if (!streetView.getVisible()) {
                  setStreetViewOpen(false);
                  addLog('🏦 Street View closed');
                  window.google.maps.event.removeListener(closeListener);
                }
              });
              
              streetView.setVisible(true);
              setStreetViewOpen(true);
              addLog(`🏦 Street View opened at ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
            } else {
              streetView.setVisible(false);
              setStreetViewOpen(false);
              addLog('🏦 Street View closed');
            }
          } else {
            addLog('⚠️ Street View not available at this location');
            
            const streetViewUrl = `https://www.google.com/maps/@${lat},${lng},3a,75y,0h,90t/data=!3m6!1e1!3m4!1s0!2e0!7i16384!8i8192`;
            window.open(streetViewUrl, '_blank', 'noopener,noreferrer');
            addLog('🏦 Street View opened in new tab (fallback)');
          }
        });
      } catch (error) {
        console.error('Street View error:', error);
        addLog('❌ Street View error: ' + error.message);
        
        const center = mapRef.current.map.getCenter();
        const lat = center.lat();
        const lng = center.lng();
        const googleMapsUrl = `https://www.google.com/maps/@${lat},${lng},3a,75y,0h,90t/data=!3m7!1e1!3m5!1s0!2e0!3e5!7i16384!8i8192`;
        window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
        addLog('🏦 Opened Google Street View in new tab');
      }
    } else {
      addLog('❌ Map not available for Street View');
    }
  }, [mapRef, addLog, streetViewOpen]);

  /**
   * Toggle fullscreen mode
   */
  const handleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        addLog('📺 Entered fullscreen mode');
      }).catch(err => {
        addLog('❌ Failed to enter fullscreen: ' + err.message);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          addLog('📺 Exited fullscreen mode');
        }).catch(err => {
          addLog('❌ Failed to exit fullscreen: ' + err.message);
        });
      }
    }
  }, [addLog]);

  /**
   * Set zoom level programmatically
   */
  const setZoomLevel = useCallback((zoom) => {
    if (mapRef.current?.map) {
      const clampedZoom = Math.min(Math.max(zoom, 1), 20);
      mapRef.current.map.setZoom(clampedZoom);
      setMapZoom(clampedZoom);
      addLog(`🔍 Zoom set to level ${clampedZoom}`);
    }
  }, [mapRef, addLog]);

  /**
   * Pan to specific coordinates
   */
  const panToLocation = useCallback((lat, lng, zoomLevel = null) => {
    if (mapRef.current?.map) {
      mapRef.current.map.panTo({ lat, lng });
      if (zoomLevel !== null) {
        mapRef.current.map.setZoom(zoomLevel);
        setMapZoom(zoomLevel);
      }
      setLiveCoordinates({ lat, lng });
      addLog(`🎯 Panned to: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    }
  }, [mapRef, addLog]);

  /**
   * Get current map bounds
   */
  const getCurrentBounds = useCallback(() => {
    if (mapRef.current?.map) {
      const bounds = mapRef.current.map.getBounds();
      if (bounds) {
        const ne = bounds.getNorthEast();
        const sw = bounds.getSouthWest();
        return {
          north: ne.lat(),
          east: ne.lng(),
          south: sw.lat(),
          west: sw.lng()
        };
      }
    }
    return null;
  }, [mapRef]);

  /**
   * Calculate dynamic scale based on zoom level
   */
  const getMapScale = useCallback((zoom, unit = 'metric') => {
    const earthCircumference = 40075000; // Earth's circumference in meters
    const pixelsAtZoom = 256 * Math.pow(2, zoom);
    const metersPerPixel = earthCircumference / pixelsAtZoom;
    const scaleDistance = metersPerPixel * 100; // 100 pixels scale

    if (unit === "imperial") {
      const feet = scaleDistance * 3.28084;
      const miles = scaleDistance * 0.000621371;
      return miles >= 1 ? `${miles.toFixed(2)} mi` : `${feet.toFixed(0)} ft`;
    } else {
      return scaleDistance >= 1000
        ? `${(scaleDistance / 1000).toFixed(2)} km`
        : `${scaleDistance.toFixed(0)} m`;
    }
  }, []);

  return {
    // State
    mapZoom,
    streetViewOpen,
    liveCoordinates,
    
    // Controls
    handleZoomIn,
    handleZoomOut,
    handleMyLocation,
    handleCenterIndia,
    handleStreetView,
    handleFullscreen,
    
    // Programmatic controls
    setZoomLevel,
    panToLocation,
    setLiveCoordinates,
    
    // Utilities
    getCurrentBounds,
    getMapScale,
    
    // State setters for external updates
    setMapZoom,
    setStreetViewOpen
  };
};

export default useMapControls;
