// import { useEffect, useMemo, useRef, useState } from "react";

// // Normalize a region value from user record to india.json st_nm when possible
// const normalizeStateName = (value) => {
//   if (!value) return null;
//   // Common exact matches first
//   const direct = [
//     "Andhra Pradesh",
//     "Arunachal Pradesh",
//     "Assam",
//     "Bihar",
//     "Chhattisgarh",
//     "Goa",
//     "Gujarat",
//     "Haryana",
//     "Himachal Pradesh",
//     "Jharkhand",
//     "Karnataka",
//     "Kerala",
//     "Madhya Pradesh",
//     "Maharashtra",
//     "Manipur",
//     "Meghalaya",
//     "Mizoram",
//     "Nagaland",
//     "Odisha",
//     "Punjab",
//     "Rajasthan",
//     "Sikkim",
//     "Tamil Nadu",
//     "Telangana",
//     "Tripura",
//     "Uttar Pradesh",
//     "Uttarakhand",
//     "West Bengal",
//     "Andaman & Nicobar",
//     "Chandigarh",
//     "Dadra & Nagar Haveli and Daman & Diu",
//     "Delhi",
//     "Jammu & Kashmir",
//     "Ladakh",
//     "Lakshadweep",
//     "Puducherry",
//   ];
//   if (direct.includes(value)) return value;

//   // Try some common alternative keys used in CreateUser options
//   const map = {
//     AndamanAndNicobarIslands: "Andaman & Nicobar",
//     DadraAndNagarHaveliAndDamanAndDiu: "Dadra & Nagar Haveli and Daman & Diu",
//     JammuAndKashmir: "Jammu & Kashmir",
//     Tamilnadu: "Tamil Nadu",
//     WestBengal: "West Bengal",
//   };
//   if (map[value]) return map[value];

//   // Heuristic: insert spaces before capital letters (simple fallback)
//   const spaced = String(value)
//     .replace(/([a-z])([A-Z])/g, "$1 $2")
//     .replace(/\s+/g, " ")
//     .trim();
//   return spaced || null;
// };

// /**
//  * useRegionAccess
//  *
//  * Builds polygons for states the current user is allowed to access and
//  * exposes a point-in-allowed-area checker.
//  */
// export default function useRegionAccess(map) {
//   const [allowedStateNames, setAllowedStateNames] = useState([]);
//   const [ready, setReady] = useState(false);
//   const polygonsRef = useRef([]); // Array<google.maps.Polygon>

//   // Load current user regions
//   useEffect(() => {
//     const current = JSON.parse(localStorage.getItem("currentUser"));
//     const all = JSON.parse(localStorage.getItem("users") || "[]");

//     // Admins: allow all India
//     if (current?.role === "admin" || current?.isAdmin) {
//       setAllowedStateNames([]); // empty means full India access
//       setReady(true);
//       return;
//     }

//     // Find user record to get regions
//     const userRecord = all.find((u) => u.username === current?.username);
//     const regions = Array.isArray(userRecord?.regions)
//       ? userRecord.regions
//       : [];
//     const normalized = regions.map(normalizeStateName).filter(Boolean);
//     setAllowedStateNames(normalized);
//   }, []);

//   // Build polygons from india.json for allowed states
//   useEffect(() => {
//     let cancelled = false;
//     async function load() {
//       // If empty array => user has no explicit regions. Treat as no access.
//       // If null/undefined or [] but admin handled above.
//       try {
//         // If no restriction (admin), we mark ready without polygons
//         if (allowedStateNames.length === 0) {
//           setReady(true);
//           return;
//         }

//         const res = await fetch("/india.json");
//         const data = await res.json();

//         // Cleanup any previous
//         polygonsRef.current.forEach((p) => p.setMap && p.setMap(null));
//         polygonsRef.current = [];

//         const features = data.features || [];
//         const selected = features.filter((f) =>
//           allowedStateNames.includes(f.properties?.st_nm)
//         );

//         // Convert coords (Polygon or MultiPolygon) -> multiple google polygons
//         selected.forEach((f) => {
//           const geometry = f.geometry;
//           const toPathsArray = (geom) => {
//             if (!geom) return [];
//             if (geom.type === "Polygon") {
//               return geom.coordinates.map((ring) =>
//                 ring.map((c) => ({ lat: c[1], lng: c[0] }))
//               );
//             }
//             if (geom.type === "MultiPolygon") {
//               return geom.coordinates.flatMap((polygon) =>
//                 polygon.map((ring) =>
//                   ring.map((c) => ({ lat: c[1], lng: c[0] }))
//                 )
//               );
//             }
//             return [];
//           };

//           const pathsArray = toPathsArray(geometry);
//           pathsArray.forEach((paths) => {
//             const poly = new window.google.maps.Polygon({
//               paths,
//               strokeColor: "#8B0000", // dark red boundary
//               strokeOpacity: 1, // fully visible border
//               strokeWeight: 2, // border thickness
//               fillColor: "#FF0000", // optional: fill color
//               fillOpacity: 0.2, // optional: semi-transparent fill
//               map: null, // don't add to map yet
//             });
//             polygonsRef.current.push(poly);
//           });
//         });
//       } catch {
//         // Fail closed: no polygons -> no access
//         polygonsRef.current = [];
//       } finally {
//         if (!cancelled) setReady(true);
//       }
//     }
//     load();
//     return () => {
//       cancelled = true;
//     };
//   }, [allowedStateNames]);

//   const isInsideAllowedArea = useMemo(() => {
//     // If admin/no restriction: allow anywhere inside India by default
//     if (allowedStateNames.length === 0) {
//       return () => true;
//     }
//     return (point) => {
//       if (!point || !window.google?.maps?.geometry?.poly) return false;
//       const latLng = new window.google.maps.LatLng(point.lat, point.lng);
//       return polygonsRef.current.some((poly) =>
//         window.google.maps.geometry.poly.containsLocation(latLng, poly)
//       );
//     };
//   }, [allowedStateNames]);

//   const fitMapToAllowedRegions = () => {
//     if (!map) return;
//     if (allowedStateNames.length === 0) return; // full access; don't change
//     const bounds = new window.google.maps.LatLngBounds();
//     polygonsRef.current.forEach((poly) =>
//       poly.getPath().forEach((latlng) => bounds.extend(latlng))
//     );
//     if (!bounds.isEmpty()) map.fitBounds(bounds);
//   };

//   return {
//     ready,
//     isInsideAllowedArea,
//     fitMapToAllowedRegions,
//     allowedStateNames,
//   };
// }

import { useEffect, useMemo, useRef, useState } from "react";

// Normalize a region value from user record to india.json st_nm when possible
const normalizeStateName = (value) => {
  if (!value) return null;

  // ✅ Direct match for states/UTs
  const direct = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman & Nicobar",
    "Chandigarh",
    "Dadra & Nagar Haveli and Daman & Diu",
    "Delhi",
    "Jammu & Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ];
  if (direct.includes(value)) return value;

  // ✅ Mapping alternative names used in CreateUser
  const map = {
    Bharat: "Bharat", // Special case for full India access
    AndamanAndNicobarIslands: "Andaman & Nicobar",
    DadraAndNagarHaveliAndDamanAndDiu: "Dadra & Nagar Haveli and Daman & Diu",
    JammuAndKashmir: "Jammu & Kashmir",
    Tamilnadu: "Tamil Nadu",
    WestBengal: "West Bengal",
  };
  if (map[value]) return map[value];

  // Fallback: auto-insert spaces before capital letters
  const spaced = String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
  return spaced || null;
};

/**
 * useRegionAccess
 *
 * Builds polygons for states the current user is allowed to access
 * and exposes a point-in-allowed-area checker.
 */
export default function useRegionAccess(map) {
  const [allowedStateNames, setAllowedStateNames] = useState([]);
  const [ready, setReady] = useState(false);
  const polygonsRef = useRef([]); // Array<google.maps.Polygon>

  // Load current user regions
  useEffect(() => {
    const current = JSON.parse(localStorage.getItem("currentUser"));
    const all = JSON.parse(localStorage.getItem("users") || "[]");

    // ✅ Admins: full India access
    if (current?.role === "admin" || current?.isAdmin) {
      setAllowedStateNames([]); // empty = full access
      setReady(true);
      return;
    }

    // Find user record to get assigned regions
    const userRecord = all.find((u) => u.username === current?.username);
    const regions = Array.isArray(userRecord?.regions)
      ? userRecord.regions
      : [];

    // ✅ If "Bharat" is selected, treat as full access
    if (regions.includes("Bharat")) {
      setAllowedStateNames([]); // empty = full access
      setReady(true);
      return;
    }

    // Normalize region names
    const normalized = regions.map(normalizeStateName).filter(Boolean);
    setAllowedStateNames(normalized);
  }, []);

  // Build polygons for allowed states
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        // ✅ If no restriction (admin or Bharat), no need to draw polygons
        if (allowedStateNames.length === 0) {
          setReady(true);
          return;
        }

        const res = await fetch("/india.json");
        const data = await res.json();

        // Cleanup old polygons
        polygonsRef.current.forEach((p) => p.setMap && p.setMap(null));
        polygonsRef.current = [];

        const features = data.features || [];
        const selected = features.filter((f) =>
          allowedStateNames.includes(f.properties?.st_nm)
        );

        // Convert Polygon or MultiPolygon to Google Maps polygons
        selected.forEach((f) => {
          const geometry = f.geometry;

          const toPathsArray = (geom) => {
            if (!geom) return [];
            if (geom.type === "Polygon") {
              return geom.coordinates.map((ring) =>
                ring.map((c) => ({ lat: c[1], lng: c[0] }))
              );
            }
            if (geom.type === "MultiPolygon") {
              return geom.coordinates.flatMap((polygon) =>
                polygon.map((ring) =>
                  ring.map((c) => ({ lat: c[1], lng: c[0] }))
                )
              );
            }
            return [];
          };

          const pathsArray = toPathsArray(geometry);
          pathsArray.forEach((paths) => {
            const poly = new window.google.maps.Polygon({
              paths,
              strokeColor: "darkred",
              strokeOpacity: 0.8,
              strokeWeight: 3,
              fillColor: "lightblue",
              fillOpacity: 0.2,
              map: map,
              clickable: false,
              zIndex: 1,
              draggable: false,
              editable: false,
            });
            polygonsRef.current.push(poly);
          });
        });
      } catch (err) {
        console.error("Error loading regions:", err);
        polygonsRef.current = [];
      } finally {
        if (!cancelled) setReady(true);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [allowedStateNames]);

  // ✅ Checks if a point is inside allowed area
  const isInsideAllowedArea = useMemo(() => {
    // Full access: always true
    if (allowedStateNames.length === 0) {
      return () => true;
    }
    return (point) => {
      if (!point || !window.google?.maps?.geometry?.poly) return false;
      const latLng = new window.google.maps.LatLng(point.lat, point.lng);
      return polygonsRef.current.some((poly) =>
        window.google.maps.geometry.poly.containsLocation(latLng, poly)
      );
    };
  }, [allowedStateNames]);

  // Fit map to allowed regions
  const fitMapToAllowedRegions = () => {
    if (!map) return;
    if (allowedStateNames.length === 0) return; // Full access, no auto-zoom
    const bounds = new window.google.maps.LatLngBounds();
    polygonsRef.current.forEach((poly) =>
      poly.getPath().forEach((latlng) => bounds.extend(latlng))
    );
    if (!bounds.isEmpty()) map.fitBounds(bounds);
  };

  return {
    ready,
    isInsideAllowedArea,
    fitMapToAllowedRegions,
    allowedStateNames,
  };
}
