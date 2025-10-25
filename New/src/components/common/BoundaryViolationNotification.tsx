import React, { useEffect, useState } from 'react';
import { useGeofencing } from '../../contexts/GeofencingProvider';

interface BoundaryViolationNotificationProps {
  onViolation?: (coordinates: { lat: number; lng: number }) => void;
}

const BoundaryViolationNotification: React.FC<BoundaryViolationNotificationProps> = ({ onViolation }) => {
  const [violations, setViolations] = useState<Array<{
    id: string;
    message: string;
    coordinates: { lat: number; lng: number };
    timestamp: number;
  }>>([]);

  const { getViolationMessage } = useGeofencing();

  // Listen for boundary violation events
  useEffect(() => {
    const handleBoundaryViolation = (event: CustomEvent) => {
      const { lat, lng, tool } = event.detail;

      const violation = {
        id: `violation-${Date.now()}-${Math.random()}`,
        message: `${tool || 'Tool'}: ${getViolationMessage()}`,
        coordinates: { lat, lng },
        timestamp: Date.now()
      };

      setViolations(prev => [...prev, violation]);

      // Auto-remove after 5 seconds
      setTimeout(() => {
        setViolations(prev => prev.filter(v => v.id !== violation.id));
      }, 5000);

      // Notify parent
      onViolation?.({ lat, lng });
    };

    window.addEventListener('boundaryViolation', handleBoundaryViolation as any);

    return () => {
      window.removeEventListener('boundaryViolation', handleBoundaryViolation as any);
    };
  }, [getViolationMessage, onViolation]);

  if (violations.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[9999] space-y-2">
      {violations.map(violation => (
        <div
          key={violation.id}
          className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg max-w-sm animate-slide-in"
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <span className="text-red-500 text-xl">🚫</span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-red-800">
                Location Outside India
              </h4>
              <p className="text-sm text-red-700 mt-1">
                {violation.message}
              </p>
              <p className="text-xs text-red-600 mt-2">
                Coordinates: {violation.coordinates.lat.toFixed(4)}, {violation.coordinates.lng.toFixed(4)}
              </p>
            </div>
            <button
              onClick={() => setViolations(prev => prev.filter(v => v.id !== violation.id))}
              className="flex-shrink-0 text-red-400 hover:text-red-600 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BoundaryViolationNotification;