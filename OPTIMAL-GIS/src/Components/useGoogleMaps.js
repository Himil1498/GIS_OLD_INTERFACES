// import { useState, useEffect } from "react";

// export function useGoogleMaps(apiKey, libraries = []) {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     if (window.google) return setLoaded(true);

//     const script = document.createElement("script");
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${"AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ"}&libraries=${libraries.join(
//       ","
//     )}`;
//     script.async = true;
//     script.defer = true;
//     script.onload = () => setLoaded(true);
//     document.head.appendChild(script);

//     return () => document.head.removeChild(script);
//   }, [apiKey, libraries]);

//   return loaded;
// }

// import { useState, useEffect } from "react";

// export default function useGoogleMaps(apiKey, libraries = []) {
//   const [loaded, setLoaded] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (window.google) return setLoaded(true);

//     const script = document.createElement("script");
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${"AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ"}&libraries=${libraries.join(
//       ","
//     )}`;
//     script.async = true;
//     script.defer = true;

//     script.onload = () => setLoaded(true);
//     script.onerror = () =>
//       setError("Failed to load Google Maps. Check your API key and network.");

//     document.head.appendChild(script);

//     return () => document.head.removeChild(script);
//   }, [apiKey, libraries]);

//   return { loaded, error };
// }
