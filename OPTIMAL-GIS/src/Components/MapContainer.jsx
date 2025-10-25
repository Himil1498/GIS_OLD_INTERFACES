/* eslint-disable no-unused-vars */
import { useEffect, useRef } from "react";

export default function MapContainer({
  center = { lat: 22.5, lng: 78.9 },
  zoom = 5
}) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    new window.google.maps.Map(mapRef.current, {
      center,
      zoom,
      gestureHandling: "greedy",
      mapTypeId: window.google.maps.MapTypeId.HYBRID
    });
  }, [center, zoom]);

  return (
    <div
      ref={mapRef}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "16px"
      }}
    />
  );
}
