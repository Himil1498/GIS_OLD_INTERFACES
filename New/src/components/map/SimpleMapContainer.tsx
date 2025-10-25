import React, { useRef, useEffect } from "react";
import { Wrapper, Status } from "@googlemaps/react-wrapper";

interface SimpleMapProps {
  center: google.maps.LatLngLiteral;
  zoom: number;
  onMapReady?: (map: google.maps.Map) => void;
}

const SimpleMap: React.FC<SimpleMapProps> = ({ center, zoom, onMapReady }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !googleMapRef.current) {
      try {
        const map = new google.maps.Map(mapRef.current, {
          center,
          zoom,
          mapTypeId: google.maps.MapTypeId.ROADMAP,
          streetViewControl: true,
          mapTypeControl: true,
          fullscreenControl: true,
          zoomControl: true,
          gestureHandling: "greedy",
          scrollwheel: true,
          draggable: true,
          clickableIcons: true,
          keyboardShortcuts: true,
          disableDoubleClickZoom: false,
          minZoom: 2,
          maxZoom: 20,
        });

        googleMapRef.current = map;

        // Apply India boundary restriction
        const indiaBounds = new google.maps.LatLngBounds(
          new google.maps.LatLng(6.4, 68.1),
          new google.maps.LatLng(37.6, 97.4)
        );

        map.setOptions({
          restriction: {
            latLngBounds: indiaBounds,
            strictBounds: false
          }
        });

        if (onMapReady) {
          onMapReady(map);
        }
      } catch (error) {
        console.error("Error creating Google Map:", error);
      }
    }
  }, [center, zoom, onMapReady]);

  return <div ref={mapRef} className="h-full w-full" />;
};

const LoadingComponent: React.FC = () => (
  <div className="h-full w-full flex items-center justify-center bg-gray-100">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
      <p className="text-gray-600">Loading Map...</p>
    </div>
  </div>
);

const ErrorComponent: React.FC<{ status: Status }> = ({ status }) => (
  <div className="h-full w-full flex items-center justify-center bg-red-50">
    <div className="text-center">
      <div className="text-red-500 text-2xl mb-2">⚠️</div>
      <p className="text-red-700">Failed to load Google Maps</p>
      <p className="text-red-600 text-sm">Status: {status}</p>
    </div>
  </div>
);

interface SimpleMapContainerProps {
  center?: google.maps.LatLngLiteral;
  zoom?: number;
  onMapReady?: (map: google.maps.Map) => void;
}

const SimpleMapContainer: React.FC<SimpleMapContainerProps> = ({
  center = { lat: 20.5937, lng: 78.9629 },
  zoom = 5,
  onMapReady
}) => {
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-yellow-50">
        <div className="text-center">
          <div className="text-yellow-500 text-2xl mb-2">⚠️</div>
          <p className="text-yellow-700">Google Maps API key not configured</p>
          <p className="text-yellow-600 text-sm">Please set REACT_APP_GOOGLE_MAPS_API_KEY</p>
        </div>
      </div>
    );
  }

  const render = (status: Status) => {
    switch (status) {
      case Status.LOADING:
        return <LoadingComponent />;
      case Status.FAILURE:
        return <ErrorComponent status={status} />;
      case Status.SUCCESS:
        return <SimpleMap center={center} zoom={zoom} onMapReady={onMapReady} />;
    }
  };

  return (
    <div className="h-full w-full">
      <Wrapper
        apiKey={apiKey}
        render={render}
        libraries={["geometry"]}
        version="beta"
      >
        <SimpleMap center={center} zoom={zoom} onMapReady={onMapReady} />
      </Wrapper>
    </div>
  );
};

export default SimpleMapContainer;