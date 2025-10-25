import { useEffect, useState } from "react";

/**
 * Custom hook to load India boundary from GeoJSON
 * and provide a function to check if a point is inside India
 */
export default function useIndiaBoundary(map) {
  const [indiaPolygons, setIndiaPolygons] = useState([]);

  // Load India GeoJSON once
  useEffect(() => {
    if (!map) return;

    fetch("/india-boundary.geojson")
      .then((res) => res.json())
      .then((data) => {
        const polygons = [];
        data.features.forEach((feature) => {
          const coords = feature.geometry.coordinates; // MultiPolygon
          coords.forEach((polygonCoords) => {
            const paths = polygonCoords.map((ring) =>
              ring.map(([lng, lat]) => ({ lat, lng }))
            );
            const poly = new window.google.maps.Polygon({
              paths,
              strokeOpacity: 0,
              fillOpacity: 0,
              map: null, // invisible
            });
            polygons.push(poly);
          });
        });
        setIndiaPolygons(polygons);
      });
  }, [map]);

  // Function to check if a point is inside India
  const isInsideIndia = (latLng) => {
    if (!indiaPolygons.length) return false;
    return indiaPolygons.some((poly) =>
      window.google.maps.geometry.poly.containsLocation(
        new window.google.maps.LatLng(latLng.lat, latLng.lng),
        poly
      )
    );
  };

  return { isInsideIndia };
}
