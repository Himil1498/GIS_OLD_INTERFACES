import React, { useState, useEffect } from 'react';
import { useGeofencing } from '../../contexts/GeofencingProvider';

interface BoundaryRestrictionControlProps {
  /** Show boundary on map when restrictions are enabled */
  showBoundaryWhenEnabled?: boolean;
  /** Map instance for showing boundary */
  map?: google.maps.Map | null;
  /** Custom styling for the control */
  className?: string;
  /** Compact mode for smaller displays */
  compact?: boolean;
  /** Callback when restriction state changes */
  onRestrictionChange?: (enabled: boolean) => void;
}

const BoundaryRestrictionControl: React.FC<BoundaryRestrictionControlProps> = ({
  showBoundaryWhenEnabled = true,
  map,
  className = '',
  compact = false,
  onRestrictionChange
}) => {
  const { isLoaded, isLoading, error, showBoundaryOnMap, getViolationMessage } = useGeofencing();

  // State for restriction toggle - stored in localStorage
  const [restrictionsEnabled, setRestrictionsEnabled] = useState(() => {
    const stored = localStorage.getItem('boundary_restrictions_enabled');
    return stored ? JSON.parse(stored) : true; // Default enabled for safety
  });

  // State for boundary display
  const [boundaryPolygons, setBoundaryPolygons] = useState<google.maps.Polygon[]>([]);
  const [showingBoundary, setShowingBoundary] = useState(false);

  // Handle restriction toggle
  const toggleRestrictions = (enabled: boolean) => {
    setRestrictionsEnabled(enabled);
    localStorage.setItem('boundary_restrictions_enabled', JSON.stringify(enabled));

    // Show/hide boundary when restriction state changes
    if (enabled && showBoundaryWhenEnabled && map && isLoaded) {
      showBoundary();
    } else if (!enabled) {
      hideBoundary();
    }

    // Notify parent component
    onRestrictionChange?.(enabled);

    // Emit global event for tools to listen to
    const event = new CustomEvent('boundaryRestrictionsChanged', {
      detail: { enabled }
    });
    window.dispatchEvent(event);
  };

  // Show boundary on map
  const showBoundary = () => {
    if (!map || !isLoaded) return;

    hideBoundary(); // Clear existing boundary first

    const polygons = showBoundaryOnMap(map, {
      color: restrictionsEnabled ? '#FF5722' : '#2196F3',
      opacity: 0.1
    });

    setBoundaryPolygons(polygons);
    setShowingBoundary(true);
  };

  // Hide boundary from map
  const hideBoundary = () => {
    boundaryPolygons.forEach(polygon => {
      if (polygon && polygon.setMap) {
        polygon.setMap(null);
      }
    });
    setBoundaryPolygons([]);
    setShowingBoundary(false);
  };

  // Auto-show boundary when restrictions are enabled and map is ready
  useEffect(() => {
    if (restrictionsEnabled && showBoundaryWhenEnabled && map && isLoaded && !showingBoundary) {
      showBoundary();
    }
  }, [restrictionsEnabled, showBoundaryWhenEnabled, map, isLoaded]);

  // Status indicator
  const getStatusIndicator = () => {
    if (isLoading) return { icon: '⏳', text: 'Loading...', color: 'text-yellow-600' };
    if (error) return { icon: '❌', text: 'Error', color: 'text-red-600' };
    if (!isLoaded) return { icon: '⚠️', text: 'Not Ready', color: 'text-orange-600' };
    if (restrictionsEnabled) return { icon: '🔒', text: 'Restricted', color: 'text-green-600' };
    return { icon: '🔓', text: 'Unrestricted', color: 'text-blue-600' };
  };

  const status = getStatusIndicator();

  if (compact) {
    return (
      <div className={`flex items-center space-x-2 p-2 bg-white rounded-lg shadow-sm border ${className}`}>
        <div className={`flex items-center space-x-1 ${status.color}`}>
          <span className="text-sm">{status.icon}</span>
          <span className="text-xs font-medium">{status.text}</span>
        </div>

        {isLoaded && (
          <label className="flex items-center space-x-1 cursor-pointer">
            <input
              type="checkbox"
              checked={restrictionsEnabled}
              onChange={(e) => toggleRestrictions(e.target.checked)}
              className="w-3 h-3 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-xs text-gray-700">Restrict</span>
          </label>
        )}
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">🗺️</span>
          <h3 className="text-sm font-semibold text-gray-900">India Boundary Restrictions</h3>
        </div>
        <div className={`flex items-center space-x-1 ${status.color}`}>
          <span>{status.icon}</span>
          <span className="text-xs font-medium">{status.text}</span>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-red-500">❌</span>
            <span className="text-sm text-red-700">Failed to load boundary data</span>
          </div>
          <p className="text-xs text-red-600 mt-1">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-yellow-500">⏳</span>
            <span className="text-sm text-yellow-700">Loading India boundary data...</span>
          </div>
        </div>
      )}

      {/* Main Control */}
      {isLoaded && (
        <div className="space-y-3">
          {/* Toggle Switch */}
          <label className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">
                  Enable Boundary Restrictions
                </span>
                {restrictionsEnabled && (
                  <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded-full">
                    Active
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {restrictionsEnabled
                  ? "Tools can only place points within India's geographical boundaries"
                  : "⚠️ Tools can place points anywhere - boundary checking disabled"
                }
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={restrictionsEnabled}
                onChange={(e) => toggleRestrictions(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
            </div>
          </label>

          {/* Boundary Display Control */}
          {map && (
            <div className="flex items-center justify-between p-2 border border-gray-200 rounded-lg">
              <span className="text-sm text-gray-700">Show Boundary on Map</span>
              <div className="flex space-x-2">
                <button
                  onClick={showBoundary}
                  disabled={showingBoundary}
                  className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Show
                </button>
                <button
                  onClick={hideBoundary}
                  disabled={!showingBoundary}
                  className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Hide
                </button>
              </div>
            </div>
          )}

          {/* Information */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <span className="text-blue-500 mt-0.5">ℹ️</span>
              <div className="text-xs text-blue-700">
                <p className="font-medium mb-1">How Boundary Restrictions Work:</p>
                <ul className="space-y-1 text-xs">
                  <li>• When enabled, all map tools validate coordinates against India's boundary</li>
                  <li>• Points outside India will be rejected with a warning message</li>
                  <li>• Tools show visual feedback when restrictions prevent actions</li>
                  <li>• The red boundary shows the valid area for placing points</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoundaryRestrictionControl;