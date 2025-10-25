// import { useRef, useState, useEffect } from "react";

// let googleMapsPromise = null;

// export default function useGoogleMapWithIndia({
//   apiKey,
//   libraries = [],
//   mapOptions = {}
// }) {
//   const mapRef = useRef(null);
//   const [map, setMap] = useState(null);
//   const [loaded, setLoaded] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!googleMapsPromise) {
//       googleMapsPromise = new Promise((resolve, reject) => {
//         if (window.google) return resolve(window.google);

//         const script = document.createElement("script");
//         script.src = `https://maps.googleapis.com/maps/api/js?key=${"AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ"}&libraries=${libraries.join(
//           ","
//         )}`;
//         script.async = true;
//         script.defer = true;

//         script.onload = () => resolve(window.google);
//         script.onerror = () => reject("Failed to load Google Maps API");

//         document.head.appendChild(script);
//       });
//     }

//     googleMapsPromise
//       .then((google) => {
//         setLoaded(true);
//         if (mapRef.current && !map) {
//           const mapInstance = new google.maps.Map(mapRef.current, {
//             center: { lat: 20.5937, lng: 78.9629 },
//             zoom: 5,
//             mapTypeId: "hybrid", // hybrid view
//             ...mapOptions
//           });
//           setMap(mapInstance);
//         }
//       })
//       .catch((err) => setError(err));
//   }, [apiKey, libraries, mapOptions]);

//   return { mapRef, map, loaded, error };
// }

import { useRef, useState, useEffect } from "react";

let googleMapsPromise = null;

export default function useGoogleMapWithIndia({
  apiKey,
  libraries = [],
  mapOptions = {}
}) {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!googleMapsPromise) {
      googleMapsPromise = new Promise((resolve, reject) => {
        if (window.google) return resolve(window.google);

        const script = document.createElement("script");
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=${libraries.join(
          ","
        )}`;
        script.async = true;
        script.defer = true;

        script.onload = () => resolve(window.google);
        script.onerror = () => reject("Failed to load Google Maps API");

        document.head.appendChild(script);
      });
    }

    googleMapsPromise
      .then((google) => {
        setLoaded(true);
        if (mapRef.current && !map) {
          // Define bounds of India
          const indiaBounds = {
            north: 37.1, // northernmost point
            south: 6.5, // southernmost point
            west: 68.1, // westernmost point
            east: 97.4 // easternmost point
          };

          const mapInstance = new google.maps.Map(mapRef.current, {
            center: { lat: 22.5, lng: 78.9 }, // center of India
            zoom: 5,
            mapTypeId: "hybrid",
            restriction: {
              latLngBounds: indiaBounds,
              strictBounds: true // prevent user from moving outside
            },
            ...mapOptions
          });

          setMap(mapInstance);
        }
      })
      .catch((err) => setError(err));
  }, [map, apiKey, libraries, mapOptions]);

  return { mapRef, map, loaded, error };
}
