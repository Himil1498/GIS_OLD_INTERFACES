import React, { useState } from 'react';
import { useGeofencing } from '../../contexts/GeofencingProvider';
import BoundaryRestrictionControl from '../common/BoundaryRestrictionControl';

interface RestrictionDemoProps {
  map?: google.maps.Map | null;
}

const RestrictionDemo: React.FC<RestrictionDemoProps> = ({ map }) => {
  const { validatePoint, restrictionsEnabled, isLoaded, getViolationMessage } = useGeofencing();
  const [testCoordinate, setTestCoordinate] = useState({ lat: 28.6139, lng: 77.2090 }); // Delhi
  const [testResult, setTestResult] = useState<{ valid: boolean; message: string } | null>(null);

  // Test coordinates
  const testLocations = [
    { name: "Delhi, India", lat: 28.6139, lng: 77.2090 },
    { name: "Mumbai, India", lat: 19.0760, lng: 72.8777 },
    { name: "Bangalore, India", lat: 12.9716, lng: 77.5946 },
    { name: "New York, USA (Outside)", lat: 40.7128, lng: -74.0060 },
    { name: "London, UK (Outside)", lat: 51.5074, lng: -0.1278 }
  ];

  const handleTestCoordinate = () => {
    const isValid = validatePoint(testCoordinate.lat, testCoordinate.lng);
    setTestResult({
      valid: isValid,
      message: isValid
        ? `✅ Point (${testCoordinate.lat.toFixed(4)}, ${testCoordinate.lng.toFixed(4)}) is ${restrictionsEnabled ? 'valid' : 'accepted (restrictions disabled)'}`
        : `❌ ${getViolationMessage()}`
    });
  };

  const handleQuickTest = (location: { name: string; lat: number; lng: number }) => {
    setTestCoordinate({ lat: location.lat, lng: location.lng });
    const isValid = validatePoint(location.lat, location.lng);
    setTestResult({
      valid: isValid,
      message: isValid
        ? `✅ ${location.name} is ${restrictionsEnabled ? 'valid' : 'accepted (restrictions disabled)'}`
        : `❌ ${location.name}: ${getViolationMessage()}`
    });
  };

  if (!isLoaded) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500">⏳</span>
          <span className="text-sm text-yellow-700">Loading boundary data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🗺️ India Boundary Restriction System Demo</h2>

        {/* Status */}
        <div className="mb-6">
          <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg ${
            restrictionsEnabled
              ? 'bg-red-50 border border-red-200'
              : 'bg-blue-50 border border-blue-200'
          }`}>
            <span className="text-lg">{restrictionsEnabled ? '🔒' : '🔓'}</span>
            <span className={`font-medium ${
              restrictionsEnabled ? 'text-red-700' : 'text-blue-700'
            }`}>
              Restrictions {restrictionsEnabled ? 'ENABLED' : 'DISABLED'}
            </span>
          </div>
        </div>

        {/* Restriction Control */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Control Panel</h3>
          <BoundaryRestrictionControl
            map={map}
            showBoundaryWhenEnabled={true}
          />
        </div>

        {/* Manual Test */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Manual Coordinate Test</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
              <input
                type="number"
                step="0.0001"
                value={testCoordinate.lat}
                onChange={(e) => setTestCoordinate(prev => ({ ...prev, lat: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter latitude"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
              <input
                type="number"
                step="0.0001"
                value={testCoordinate.lng}
                onChange={(e) => setTestCoordinate(prev => ({ ...prev, lng: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter longitude"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleTestCoordinate}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                Test Point
              </button>
            </div>
          </div>

          {testResult && (
            <div className={`mt-4 p-3 rounded-lg ${
              testResult.valid
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <p className={`text-sm font-medium ${
                testResult.valid ? 'text-green-700' : 'text-red-700'
              }`}>
                {testResult.message}
              </p>
            </div>
          )}
        </div>

        {/* Quick Tests */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Test Locations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {testLocations.map((location, index) => (
              <button
                key={index}
                onClick={() => handleQuickTest(location)}
                className="p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors focus:ring-2 focus:ring-blue-500"
              >
                <div className="font-medium text-gray-900">{location.name}</div>
                <div className="text-xs text-gray-500">
                  {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">How It Works</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• <strong>When Enabled:</strong> All map tools validate coordinates against India's boundary using precise polygon data</li>
            <li>• <strong>When Disabled:</strong> All coordinates are accepted without validation</li>
            <li>• <strong>Graceful Fallback:</strong> During loading, there's a 10-second grace period where points are allowed</li>
            <li>• <strong>Visual Feedback:</strong> Red boundary shows valid area when restrictions are active</li>
            <li>• <strong>Tool Integration:</strong> Distance measurement, elevation, polygon drawing, and location tools all respect restrictions</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RestrictionDemo;