import { useState, useCallback, useEffect, useMemo } from 'react';

// Sample region boundaries (in real app this would come from API)
const REGION_BOUNDARIES = {
  gujarat: {
    name: 'Gujarat',
    bounds: {
      north: 24.7,
      south: 20.1,
      east: 74.5,
      west: 68.1
    },
    center: { lat: 23.0225, lng: 72.5714 },
    polygon: [
      { lat: 24.7, lng: 68.1 },
      { lat: 24.7, lng: 74.5 },
      { lat: 20.1, lng: 74.5 },
      { lat: 20.1, lng: 68.1 },
    ]
  },
  goa: {
    name: 'Goa',
    bounds: {
      north: 15.8,
      south: 14.9,
      east: 74.3,
      west: 73.7
    },
    center: { lat: 15.2993, lng: 74.1240 },
    polygon: [
      { lat: 15.8, lng: 73.7 },
      { lat: 15.8, lng: 74.3 },
      { lat: 14.9, lng: 74.3 },
      { lat: 14.9, lng: 73.7 },
    ]
  },
  delhi: {
    name: 'Delhi',
    bounds: {
      north: 28.9,
      south: 28.4,
      east: 77.4,
      west: 76.8
    },
    center: { lat: 28.7041, lng: 77.1025 },
    polygon: [
      { lat: 28.9, lng: 76.8 },
      { lat: 28.9, lng: 77.4 },
      { lat: 28.4, lng: 77.4 },
      { lat: 28.4, lng: 76.8 },
    ]
  },
  maharashtra: {
    name: 'Maharashtra',
    bounds: {
      north: 22.0,
      south: 15.6,
      east: 80.9,
      west: 72.6
    },
    center: { lat: 19.7515, lng: 75.7139 },
    polygon: [
      { lat: 22.0, lng: 72.6 },
      { lat: 22.0, lng: 80.9 },
      { lat: 15.6, lng: 80.9 },
      { lat: 15.6, lng: 72.6 },
    ]
  },
  karnataka: {
    name: 'Karnataka',
    bounds: {
      north: 18.4,
      south: 11.5,
      east: 78.6,
      west: 74.0
    },
    center: { lat: 15.3173, lng: 75.7139 },
    polygon: [
      { lat: 18.4, lng: 74.0 },
      { lat: 18.4, lng: 78.6 },
      { lat: 11.5, lng: 78.6 },
      { lat: 11.5, lng: 74.0 },
    ]
  }
};

// Permission levels for different features
const FEATURE_PERMISSIONS = {
  VIEW_MAP: 'view_map',
  MEASURE_DISTANCE: 'measure_distance',
  MEASURE_AREA: 'measure_area',
  PLACE_MARKERS: 'place_markers',
  LOAD_BOUNDARIES: 'load_boundaries',
  EXPORT_DATA: 'export_data',
  ADMIN_FUNCTIONS: 'admin_functions'
};

/**
 * Custom hook for managing region-based access control
 * Handles user region assignments, permissions, and map restrictions
 */
export const useRegionControl = (mapRef, addLog) => {
  // Mock user data (in real app this would come from authentication context)
  const [currentUser, setCurrentUser] = useState({
    id: 'user123',
    name: 'John Doe',
    role: 'regional_manager',
    assignedRegions: ['gujarat', 'goa'], // User can access Gujarat and Goa
    permissions: [
      FEATURE_PERMISSIONS.VIEW_MAP,
      FEATURE_PERMISSIONS.MEASURE_DISTANCE,
      FEATURE_PERMISSIONS.MEASURE_AREA,
      FEATURE_PERMISSIONS.PLACE_MARKERS,
      FEATURE_PERMISSIONS.LOAD_BOUNDARIES,
      FEATURE_PERMISSIONS.EXPORT_DATA
    ]
  });

  const [activeRegion, setActiveRegion] = useState(null);
  const [regionPolygons, setRegionPolygons] = useState([]);
  const [isOutsideRegion, setIsOutsideRegion] = useState(false);
  const [restrictedFeatureAttempts, setRestrictedFeatureAttempts] = useState(0);

  // Get accessible regions for current user
  const accessibleRegions = useMemo(() => {
    return currentUser.assignedRegions.map(regionKey => ({
      key: regionKey,
      ...REGION_BOUNDARIES[regionKey]
    }));
  }, [currentUser.assignedRegions]);

  // Get region names for profile display
  const assignedRegionNames = useMemo(() => {
    return accessibleRegions.map(region => region.name).join(', ');
  }, [accessibleRegions]);

  /**
   * Check if user has permission for a specific feature
   */
  const hasPermission = useCallback((permission) => {
    return currentUser.permissions.includes(permission);
  }, [currentUser.permissions]);

  /**
   * Check if coordinates are within any assigned region
   */
  const isWithinAssignedRegion = useCallback((lat, lng) => {
    return accessibleRegions.some(region => {
      const bounds = region.bounds;
      return lat >= bounds.south && lat <= bounds.north &&
             lng >= bounds.west && lng <= bounds.east;
    });
  }, [accessibleRegions]);

  /**
   * Get the region that contains the given coordinates
   */
  const getRegionForCoordinates = useCallback((lat, lng) => {
    return accessibleRegions.find(region => {
      const bounds = region.bounds;
      return lat >= bounds.south && lat <= bounds.north &&
             lng >= bounds.west && lng <= bounds.east;
    });
  }, [accessibleRegions]);

  /**
   * Highlight assigned regions on the map
   */
  const highlightAssignedRegions = useCallback(() => {
    if (!mapRef.current?.map || !window.google) return;

    // Clear existing polygons
    regionPolygons.forEach(polygon => polygon.setMap(null));
    const newPolygons = [];

    accessibleRegions.forEach((region, index) => {
      const polygon = new window.google.maps.Polygon({
        paths: region.polygon,
        strokeColor: '#2196F3',
        strokeOpacity: 0.8,
        strokeWeight: 3,
        fillColor: '#2196F3',
        fillOpacity: 0.1,
        clickable: true,
        zIndex: 1
      });

      polygon.setMap(mapRef.current.map);
      
      // Add click listener
      polygon.addListener('click', () => {
        setActiveRegion(region.key);
        addLog(`🗺️ Selected region: ${region.name}`);
        
        // Center map on region
        mapRef.current.map.setCenter(region.center);
        mapRef.current.map.setZoom(8);
      });

      // Add info window on hover
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px;">
            <h3 style="margin: 0 0 4px 0; color: #1976d2;">${region.name}</h3>
            <p style="margin: 0; font-size: 12px; color: #666;">
              Your assigned region - Click to focus
            </p>
          </div>
        `
      });

      polygon.addListener('mouseover', (event) => {
        infoWindow.setPosition(event.latLng);
        infoWindow.open(mapRef.current.map);
      });

      polygon.addListener('mouseout', () => {
        infoWindow.close();
      });

      newPolygons.push(polygon);
    });

    setRegionPolygons(newPolygons);
    addLog(`✨ Highlighted ${accessibleRegions.length} assigned region(s): ${assignedRegionNames}`);
  }, [mapRef, accessibleRegions, assignedRegionNames, regionPolygons, addLog]);

  /**
   * Check current map center against assigned regions
   */
  const checkMapPosition = useCallback(() => {
    if (!mapRef.current?.map) return;

    const center = mapRef.current.map.getCenter();
    const lat = center.lat();
    const lng = center.lng();
    
    const withinRegion = isWithinAssignedRegion(lat, lng);
    setIsOutsideRegion(!withinRegion);
    
    if (!withinRegion) {
      const region = getRegionForCoordinates(lat, lng);
      if (region) {
        addLog(`⚠️ Moved to ${region.name} - you have access here`);
      } else {
        addLog('⚠️ Moved outside assigned regions - some features may be restricted');
      }
    }
  }, [mapRef, isWithinAssignedRegion, getRegionForCoordinates, addLog]);

  /**
   * Enforce region-based restrictions for actions
   */
  const enforceRegionRestriction = useCallback((actionName, lat, lng) => {
    if (!isWithinAssignedRegion(lat, lng)) {
      setRestrictedFeatureAttempts(prev => prev + 1);
      addLog(`❌ ${actionName} is restricted outside your assigned regions`);
      
      // After multiple attempts, guide user back to assigned region
      if (restrictedFeatureAttempts >= 2) {
        const firstRegion = accessibleRegions[0];
        if (firstRegion && mapRef.current?.map) {
          mapRef.current.map.setCenter(firstRegion.center);
          mapRef.current.map.setZoom(8);
          addLog(`🎯 Redirected to your assigned region: ${firstRegion.name}`);
          setRestrictedFeatureAttempts(0);
        }
      }
      return false;
    }
    return true;
  }, [isWithinAssignedRegion, restrictedFeatureAttempts, accessibleRegions, addLog, mapRef]);

  /**
   * Focus map on specific assigned region
   */
  const focusOnRegion = useCallback((regionKey) => {
    const region = REGION_BOUNDARIES[regionKey];
    if (region && currentUser.assignedRegions.includes(regionKey) && mapRef.current?.map) {
      mapRef.current.map.setCenter(region.center);
      mapRef.current.map.setZoom(8);
      setActiveRegion(regionKey);
      addLog(`🎯 Focused on ${region.name}`);
    } else if (!currentUser.assignedRegions.includes(regionKey)) {
      addLog(`❌ Access denied to ${region?.name || regionKey}`);
    }
  }, [currentUser.assignedRegions, mapRef, addLog]);

  /**
   * Get region statistics and info
   */
  const getRegionStats = useCallback(() => {
    return {
      totalAssigned: accessibleRegions.length,
      activeRegion: activeRegion ? REGION_BOUNDARIES[activeRegion]?.name : null,
      isOutsideRegion,
      restrictedAttempts: restrictedFeatureAttempts,
      accessibleRegionNames: assignedRegionNames
    };
  }, [accessibleRegions, activeRegion, isOutsideRegion, restrictedFeatureAttempts, assignedRegionNames]);

  /**
   * Update user region assignments (admin function)
   */
  const updateUserRegions = useCallback((newRegions) => {
    if (hasPermission(FEATURE_PERMISSIONS.ADMIN_FUNCTIONS)) {
      setCurrentUser(prev => ({
        ...prev,
        assignedRegions: newRegions
      }));
      addLog(`🔄 Updated assigned regions: ${newRegions.join(', ')}`);
    } else {
      addLog('❌ Insufficient permissions to update regions');
    }
  }, [hasPermission, addLog]);

  /**
   * Export region access report
   */
  const exportRegionReport = useCallback(() => {
    if (!hasPermission(FEATURE_PERMISSIONS.EXPORT_DATA)) {
      addLog('❌ Export permission required');
      return null;
    }

    const report = {
      user: {
        id: currentUser.id,
        name: currentUser.name,
        role: currentUser.role
      },
      regions: accessibleRegions.map(region => ({
        key: region.key,
        name: region.name,
        bounds: region.bounds,
        center: region.center
      })),
      permissions: currentUser.permissions,
      stats: getRegionStats(),
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `region-access-report-${currentUser.id}-${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    addLog('📊 Region access report exported');
    return report;
  }, [hasPermission, currentUser, accessibleRegions, getRegionStats, addLog]);

  // Setup map listeners on mount
  useEffect(() => {
    if (mapRef.current?.map) {
      const dragEndListener = mapRef.current.map.addListener('dragend', checkMapPosition);
      const zoomChangedListener = mapRef.current.map.addListener('zoom_changed', checkMapPosition);
      
      // Initial region highlighting
      setTimeout(() => {
        highlightAssignedRegions();
        checkMapPosition();
      }, 1000);

      return () => {
        if (window.google?.maps?.event) {
          window.google.maps.event.removeListener(dragEndListener);
          window.google.maps.event.removeListener(zoomChangedListener);
        }
      };
    }
  }, [mapRef, checkMapPosition, highlightAssignedRegions]);

  // Cleanup polygons on unmount
  useEffect(() => {
    return () => {
      regionPolygons.forEach(polygon => polygon.setMap(null));
    };
  }, [regionPolygons]);

  return {
    // User and region data
    currentUser,
    accessibleRegions,
    assignedRegionNames,
    activeRegion,
    isOutsideRegion,
    
    // Permission checking
    hasPermission,
    FEATURE_PERMISSIONS,
    
    // Region validation
    isWithinAssignedRegion,
    getRegionForCoordinates,
    enforceRegionRestriction,
    
    // Map interactions
    highlightAssignedRegions,
    focusOnRegion,
    checkMapPosition,
    
    // Utilities
    getRegionStats,
    exportRegionReport,
    updateUserRegions,
    
    // State setters
    setCurrentUser,
    setActiveRegion,
    
    // Constants
    REGION_BOUNDARIES
  };
};

export default useRegionControl;
