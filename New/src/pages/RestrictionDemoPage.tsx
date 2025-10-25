import React, { useState } from 'react';
import NavigationBar from '../components/common/NavigationBar';
import ComprehensiveGoogleMapInterface from '../components/map/ComprehensiveGoogleMapInterface';
import Footer from '../components/common/Footer';
import RestrictionDemo from '../components/demo/RestrictionDemo';
import BoundaryViolationNotification from '../components/common/BoundaryViolationNotification';

const RestrictionDemoPage: React.FC = () => {
  const [mapInstance, setMapInstance] = useState<google.maps.Map | null>(null);
  const [showDemo, setShowDemo] = useState(true);

  return (
    <div className="demo-page-layout h-screen bg-gray-50">
      {/* Navigation */}
      <NavigationBar mapInstance={mapInstance} />

      {/* Main Content */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Panel - Demo Controls */}
        {showDemo && (
          <div className="w-1/2 bg-white border-r border-gray-200 overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-bold text-gray-900">Restriction Demo</h1>
                <button
                  onClick={() => setShowDemo(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <RestrictionDemo map={mapInstance} />
            </div>
          </div>
        )}

        {/* Right Panel - Map */}
        <div className={`${showDemo ? 'w-2/3' : 'w-full'} relative`}>
          {!showDemo && (
            <button
              onClick={() => setShowDemo(true)}
              className="absolute top-4 left-4 z-10 px-3 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
            >
              Show Demo Panel
            </button>
          )}
          <ComprehensiveGoogleMapInterface onMapReady={setMapInstance} />
        </div>
      </div>

      {/* Footer */}
      <Footer isMapView={true} isCollapsed={true} onToggleCollapse={() => {}} />

      {/* Boundary Violation Notifications */}
      <BoundaryViolationNotification />
    </div>
  );
};

export default RestrictionDemoPage;