// import React, { useState, useEffect, useRef } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "../../store";
// import { addToolData, ToolDataItem, RadiusData } from "../../store/slices/toolDataSlice";

// interface RadiusDrawingToolProps {
//   map: google.maps.Map | null;
//   isActive: boolean;
//   onClose: () => void;
// }

// const RadiusDrawingTool: React.FC<RadiusDrawingToolProps> = ({
//   map,
//   isActive,
//   onClose,
// }) => {
//   const dispatch = useDispatch<AppDispatch>();
//   const user = useSelector((state: RootState) => state.auth.user);

//   const [center, setCenter] = useState<google.maps.LatLngLiteral | null>(null);
//   const [radius, setRadius] = useState<number>(1000); // Default 1km in meters
//   const [unit, setUnit] = useState<"km" | "m" | "mi">("km");
//   const [fillColor, setFillColor] = useState("#4285F4");
//   const [strokeColor, setStrokeColor] = useState("#1a73e8");
//   const [fillOpacity, setFillOpacity] = useState(0.35);
//   const [isDrawing, setIsDrawing] = useState(false);
//   const [showSaveDialog, setShowSaveDialog] = useState(false);
//   const [saveName, setSaveName] = useState("");
//   const [saveDescription, setSaveDescription] = useState("");

//   const circleRef = useRef<google.maps.Circle | null>(null);
//   const markerRef = useRef<google.maps.Marker | null>(null);
//   const clickListenerRef = useRef<google.maps.MapsEventListener | null>(null);

//   // Convert radius to display unit
//   const getDisplayRadius = () => {
//     switch (unit) {
//       case "km":
//         return (radius / 1000).toFixed(2);
//       case "m":
//         return radius.toFixed(0);
//       case "mi":
//         return (radius / 1609.34).toFixed(2);
//       default:
//         return radius.toString();
//     }
//   };

//   // Convert display value to meters
//   const setRadiusFromDisplay = (value: number) => {
//     switch (unit) {
//       case "km":
//         setRadius(value * 1000);
//         break;
//       case "m":
//         setRadius(value);
//         break;
//       case "mi":
//         setRadius(value * 1609.34);
//         break;
//     }
//   };

//   // Calculate area
//   const calculateArea = (radiusInMeters: number): number => {
//     return Math.PI * radiusInMeters * radiusInMeters;
//   };

//   // Start drawing mode
//   const startDrawing = () => {
//     if (!map) return;

//     setIsDrawing(true);
//     map.setOptions({ draggableCursor: "crosshair" });

//     // Add click listener to map
//     clickListenerRef.current = map.addListener("click", (e: google.maps.MapMouseEvent) => {
//       if (e.latLng) {
//         const newCenter = {
//           lat: e.latLng.lat(),
//           lng: e.latLng.lng(),
//         };
//         setCenter(newCenter);
//         drawCircle(newCenter, radius);
//         setIsDrawing(false);
//       }
//     });
//   };

//   // Draw circle on map
//   const drawCircle = (centerPos: google.maps.LatLngLiteral, radiusValue: number) => {
//     if (!map) return;

//     // Remove existing circle and marker
//     if (circleRef.current) {
//       circleRef.current.setMap(null);
//     }
//     if (markerRef.current) {
//       markerRef.current.setMap(null);
//     }

//     // Create new circle
//     const circle = new google.maps.Circle({
//       map,
//       center: centerPos,
//       radius: radiusValue,
//       fillColor: fillColor,
//       fillOpacity: fillOpacity,
//       strokeColor: strokeColor,
//       strokeOpacity: 0.8,
//       strokeWeight: 2,
//       editable: true,
//       draggable: true,
//     });

//     circleRef.current = circle;

//     // Add center marker
//     const marker = new google.maps.Marker({
//       map,
//       position: centerPos,
//       draggable: true,
//       icon: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 6,
//         fillColor: strokeColor,
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 2,
//       },
//     });

//     markerRef.current = marker;

//     // Update when circle is edited
//     circle.addListener("radius_changed", () => {
//       const newRadius = circle.getRadius();
//       setRadius(newRadius);
//     });

//     circle.addListener("center_changed", () => {
//       const newCenter = circle.getCenter();
//       if (newCenter) {
//         const pos = { lat: newCenter.lat(), lng: newCenter.lng() };
//         setCenter(pos);
//         if (marker) {
//           marker.setPosition(pos);
//         }
//       }
//     });

//     // Sync marker dragging with circle
//     marker.addListener("drag", (e: google.maps.MapMouseEvent) => {
//       if (e.latLng) {
//         const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
//         circle.setCenter(pos);
//       }
//     });

//     marker.addListener("dragend", (e: google.maps.MapMouseEvent) => {
//       if (e.latLng) {
//         setCenter({ lat: e.latLng.lat(), lng: e.latLng.lng() });
//       }
//     });

//     // Fit map to circle bounds
//     map.fitBounds(circle.getBounds()!);
//   };

//   // Update circle when properties change
//   useEffect(() => {
//     if (center && circleRef.current) {
//       circleRef.current.setOptions({
//         fillColor: fillColor,
//         strokeColor: strokeColor,
//         fillOpacity: fillOpacity,
//         radius: radius,
//       });
//     }
//   }, [fillColor, strokeColor, fillOpacity, radius, center]);

//   // Redraw circle when center or radius changes
//   useEffect(() => {
//     if (center) {
//       drawCircle(center, radius);
//     }
//   }, [center, radius]);

//   // Clear drawing
//   const clearDrawing = () => {
//     if (circleRef.current) {
//       circleRef.current.setMap(null);
//       circleRef.current = null;
//     }
//     if (markerRef.current) {
//       markerRef.current.setMap(null);
//       markerRef.current = null;
//     }
//     setCenter(null);
//     setIsDrawing(false);
//   };

//   // Save radius data
//   const handleSave = () => {
//     if (!center || !user) return;

//     const radiusData: RadiusData = {
//       center,
//       radius,
//       unit,
//       fillColor,
//       strokeColor,
//       area: calculateArea(radius),
//     };

//     const toolDataItem: ToolDataItem = {
//       id: `radius_${Date.now()}`,
//       name: saveName || `Radius - ${new Date().toLocaleString()}`,
//       type: "radius",
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//       createdBy: user.id,
//       data: radiusData,
//       metadata: {
//         description: saveDescription,
//         color: fillColor,
//       },
//     };

//     dispatch(addToolData(toolDataItem));
//     setShowSaveDialog(false);
//     setSaveName("");
//     setSaveDescription("");
//     alert("Radius saved successfully!");
//   };

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       if (clickListenerRef.current) {
//         google.maps.event.removeListener(clickListenerRef.current);
//       }
//       if (circleRef.current) {
//         circleRef.current.setMap(null);
//       }
//       if (markerRef.current) {
//         markerRef.current.setMap(null);
//       }
//       if (map) {
//         map.setOptions({ draggableCursor: "" });
//       }
//     };
//   }, []);

//   // Reset cursor when not drawing
//   useEffect(() => {
//     if (!isDrawing && map) {
//       map.setOptions({ draggableCursor: "" });
//       if (clickListenerRef.current) {
//         google.maps.event.removeListener(clickListenerRef.current);
//         clickListenerRef.current = null;
//       }
//     }
//   }, [isDrawing, map]);

//   if (!isActive) return null;

//   return (
//     <div className="absolute top-20 right-4 bg-white rounded-lg shadow-lg p-4 w-80 z-10">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center">
//           <span className="mr-2">⭕</span>
//           Radius Tool
//         </h3>
//         <button
//           onClick={onClose}
//           className="text-gray-400 hover:text-gray-600"
//         >
//           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         </button>
//       </div>

//       {/* Controls */}
//       <div className="space-y-4">
//         {/* Draw Button */}
//         {!center && (
//           <button
//             onClick={startDrawing}
//             disabled={isDrawing}
//             className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
//               isDrawing
//                 ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                 : "bg-blue-600 text-white hover:bg-blue-700"
//             }`}
//           >
//             {isDrawing ? "Click on map to place circle" : "Start Drawing"}
//           </button>
//         )}

//         {/* Radius Input */}
//         {center && (
//           <>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Radius
//               </label>
//               <div className="flex items-center space-x-2">
//                 <input
//                   type="number"
//                   value={getDisplayRadius()}
//                   onChange={(e) => setRadiusFromDisplay(parseFloat(e.target.value) || 0)}
//                   min="0"
//                   step="0.1"
//                   className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 />
//                 <select
//                   value={unit}
//                   onChange={(e) => setUnit(e.target.value as "km" | "m" | "mi")}
//                   className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="m">m</option>
//                   <option value="km">km</option>
//                   <option value="mi">mi</option>
//                 </select>
//               </div>
//             </div>

//             {/* Area Display */}
//             <div className="p-3 bg-blue-50 rounded-lg">
//               <div className="text-sm text-gray-600">Area</div>
//               <div className="text-lg font-semibold text-blue-900">
//                 {(calculateArea(radius) / 1000000).toFixed(2)} km²
//               </div>
//             </div>

//             {/* Color Pickers */}
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Fill Color
//                 </label>
//                 <input
//                   type="color"
//                   value={fillColor}
//                   onChange={(e) => setFillColor(e.target.value)}
//                   className="w-full h-10 rounded border border-gray-300 cursor-pointer"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Stroke Color
//                 </label>
//                 <input
//                   type="color"
//                   value={strokeColor}
//                   onChange={(e) => setStrokeColor(e.target.value)}
//                   className="w-full h-10 rounded border border-gray-300 cursor-pointer"
//                 />
//               </div>
//             </div>

//             {/* Opacity Slider */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Fill Opacity: {(fillOpacity * 100).toFixed(0)}%
//               </label>
//               <input
//                 type="range"
//                 min="0"
//                 max="1"
//                 step="0.05"
//                 value={fillOpacity}
//                 onChange={(e) => setFillOpacity(parseFloat(e.target.value))}
//                 className="w-full"
//               />
//             </div>

//             {/* Action Buttons */}
//             <div className="flex space-x-2">
//               <button
//                 onClick={() => setShowSaveDialog(true)}
//                 className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
//               >
//                 Save
//               </button>
//               <button
//                 onClick={clearDrawing}
//                 className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
//               >
//                 Clear
//               </button>
//             </div>
//           </>
//         )}
//       </div>

//       {/* Save Dialog */}
//       {showSaveDialog && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-96">
//             <h4 className="text-lg font-semibold text-gray-900 mb-4">Save Radius</h4>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Name *
//                 </label>
//                 <input
//                   type="text"
//                   value={saveName}
//                   onChange={(e) => setSaveName(e.target.value)}
//                   placeholder="Enter name"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Description
//                 </label>
//                 <textarea
//                   value={saveDescription}
//                   onChange={(e) => setSaveDescription(e.target.value)}
//                   placeholder="Enter description (optional)"
//                   rows={3}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             </div>

//             <div className="flex space-x-3 mt-6">
//               <button
//                 onClick={() => setShowSaveDialog(false)}
//                 className="flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSave}
//                 disabled={!saveName.trim()}
//                 className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RadiusDrawingTool;
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { addToolData, deleteToolData, ToolDataItem, RadiusData } from "../../store/slices/toolDataSlice";
import { validateGeofence, UnifiedGeofenceConfig } from "../../utils/unifiedGeofencing";

interface RadiusDrawingToolProps {
  map: google.maps.Map | null;
  isActive: boolean;
  onToggle: () => void;
  mapWidth: number;
  mapHeight: number;
  onDataChange?: (hasData: boolean) => void;
  isPrimaryTool?: boolean;
  multiToolMode?: boolean;
}

const RadiusDrawingTool: React.FC<RadiusDrawingToolProps> = ({
  map,
  isActive,
  onToggle,
  onDataChange
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const savedItems = useSelector((state: RootState) => state.toolData.items.filter(item => item.type === "radius"));

  const [center, setCenter] = useState<google.maps.LatLngLiteral | null>(null);
  const [radius, setRadius] = useState<number>(1000);
  const [unit, setUnit] = useState<"km" | "m" | "mi">("km");
  const [fillColor, setFillColor] = useState("#4285F4");
  const [strokeColor, setStrokeColor] = useState("#1a73e8");
  const [fillOpacity, setFillOpacity] = useState(0.35);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [saveDescription, setSaveDescription] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [strokeWeight, setStrokeWeight] = useState(2);
  const [showHistory, setShowHistory] = useState(false);

  const circleRef = useRef<google.maps.Circle | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const clickListenerRef = useRef<google.maps.MapsEventListener | null>(null);
  const listenersRef = useRef<google.maps.MapsEventListener[]>([]);
  const isUpdatingRef = useRef(false);

  // Convert radius to display unit
  const getDisplayRadius = () => {
    switch (unit) {
      case "km":
        return (radius / 1000).toFixed(2);
      case "m":
        return radius.toFixed(0);
      case "mi":
        return (radius / 1609.34).toFixed(2);
      default:
        return radius.toString();
    }
  };

  // Convert display value to meters
  const setRadiusFromDisplay = (value: number) => {
    let newRadius: number;
    switch (unit) {
      case "km":
        newRadius = value * 1000;
        break;
      case "m":
        newRadius = value;
        break;
      case "mi":
        newRadius = value * 1609.34;
        break;
      default:
        newRadius = value;
    }
    setRadius(newRadius);
    if (circleRef.current && !isUpdatingRef.current) {
      circleRef.current.setRadius(newRadius);
    }
  };

  // Calculate area
  const calculateArea = (radiusInMeters: number): number => {
    return Math.PI * radiusInMeters * radiusInMeters;
  };

  // Calculate perimeter
  const calculatePerimeter = (radiusInMeters: number): number => {
    return 2 * Math.PI * radiusInMeters;
  };

  // Start drawing mode
  const startDrawing = () => {
    if (!map) return;

    setIsDrawing(true);
    map.setOptions({ draggableCursor: "crosshair" });

    clickListenerRef.current = map.addListener(
      "click",
      async (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          const lat = e.latLng.lat();
          const lng = e.latLng.lng();

          // Validate point is within India
          const geofenceConfig: UnifiedGeofenceConfig = {
            strictMode: true,
            showWarnings: true,
            allowNearBorder: false,
            borderTolerance: 10
          };

          const validation = await validateGeofence(lat, lng, geofenceConfig);

          if (!validation.isValid) {
            // Show error notification
            const errorMsg = document.createElement("div");
            errorMsg.className =
              "fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-md";
            errorMsg.innerHTML = `
              <div class="font-bold mb-1">⚠️ Location Outside India</div>
              <div class="text-sm">${validation.message}</div>
            `;
            document.body.appendChild(errorMsg);
            setTimeout(() => errorMsg.remove(), 5000);

            // Keep drawing mode active so user can try again
            return;
          }

          // Point is valid, create the circle
          const newCenter = { lat, lng };
          setCenter(newCenter);
          createCircle(newCenter, radius);
          setIsDrawing(false);
          if (map) {
            map.setOptions({ draggableCursor: "" });
          }
        }
      }
    );
  };

  // Create circle on map
  const createCircle = (
    centerPos: google.maps.LatLngLiteral,
    radiusValue: number
  ) => {
    if (!map) return;

    // Clean up existing circle
    removeCircle();

    // Create new circle
    const circle = new google.maps.Circle({
      map,
      center: centerPos,
      radius: radiusValue,
      fillColor: fillColor,
      fillOpacity: fillOpacity,
      strokeColor: strokeColor,
      strokeOpacity: 0.8,
      strokeWeight: strokeWeight,
      editable: true,
      draggable: true
    });

    circleRef.current = circle;

    // Create center marker
    const marker = new google.maps.Marker({
      map,
      position: centerPos,
      draggable: true,
      title: "Drag to move circle",
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: strokeColor,
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2
      }
    });

    markerRef.current = marker;

    // Set up event listeners
    const radiusListener = circle.addListener("radius_changed", () => {
      if (!isUpdatingRef.current) {
        isUpdatingRef.current = true;
        const newRadius = circle.getRadius();
        setRadius(newRadius);
        setTimeout(() => {
          isUpdatingRef.current = false;
        }, 0);
      }
    });

    const centerListener = circle.addListener("center_changed", async () => {
      if (!isUpdatingRef.current) {
        isUpdatingRef.current = true;
        const newCenter = circle.getCenter();
        if (newCenter) {
          const pos = { lat: newCenter.lat(), lng: newCenter.lng() };

          // Validate new position is within India
          const validation = await validateGeofence(pos.lat, pos.lng, {
            strictMode: true,
            showWarnings: true,
            allowNearBorder: false,
            borderTolerance: 10
          });

          if (!validation.isValid) {
            // Revert to previous valid position
            circle.setCenter(center!);
            if (marker) {
              marker.setPosition(center!);
            }

            // Show warning
            const warnMsg = document.createElement("div");
            warnMsg.className =
              "fixed top-4 right-4 bg-orange-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-md";
            warnMsg.innerHTML = `
              <div class="font-bold mb-1">⚠️ Cannot Move Outside India</div>
              <div class="text-sm">Circle center must remain within India's boundaries</div>
            `;
            document.body.appendChild(warnMsg);
            setTimeout(() => warnMsg.remove(), 3000);
          } else {
            setCenter(pos);
            if (marker) {
              marker.setPosition(pos);
            }
          }
        }
        setTimeout(() => {
          isUpdatingRef.current = false;
        }, 0);
      }
    });

    const markerDragListener = marker.addListener(
      "drag",
      (e: google.maps.MapMouseEvent) => {
        if (e.latLng && !isUpdatingRef.current) {
          const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
          circle.setCenter(pos);
        }
      }
    );

    const markerDragEndListener = marker.addListener(
      "dragend",
      async (e: google.maps.MapMouseEvent) => {
        if (e.latLng && !isUpdatingRef.current) {
          isUpdatingRef.current = true;
          const lat = e.latLng.lat();
          const lng = e.latLng.lng();

          // Validate new position is within India
          const validation = await validateGeofence(lat, lng, {
            strictMode: true,
            showWarnings: true,
            allowNearBorder: false,
            borderTolerance: 10
          });

          if (!validation.isValid) {
            // Revert to previous valid position
            marker.setPosition(center!);
            circle.setCenter(center!);

            // Show warning
            const warnMsg = document.createElement("div");
            warnMsg.className =
              "fixed top-4 right-4 bg-orange-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-md";
            warnMsg.innerHTML = `
              <div class="font-bold mb-1">⚠️ Cannot Move Outside India</div>
              <div class="text-sm">${validation.message}</div>
            `;
            document.body.appendChild(warnMsg);
            setTimeout(() => warnMsg.remove(), 3000);
          } else {
            setCenter({ lat, lng });
          }

          setTimeout(() => {
            isUpdatingRef.current = false;
          }, 0);
        }
      }
    );

    listenersRef.current = [
      radiusListener,
      centerListener,
      markerDragListener,
      markerDragEndListener
    ];

    // Fit map bounds
    const bounds = circle.getBounds();
    if (bounds) {
      map.fitBounds(bounds);
    }
  };

  // Remove circle and marker
  const removeCircle = () => {
    if (circleRef.current) {
      circleRef.current.setMap(null);
      circleRef.current = null;
    }
    if (markerRef.current) {
      markerRef.current.setMap(null);
      markerRef.current = null;
    }
    listenersRef.current.forEach((listener) => {
      google.maps.event.removeListener(listener);
    });
    listenersRef.current = [];
  };

  // Update circle appearance
  useEffect(() => {
    if (circleRef.current && !isUpdatingRef.current) {
      circleRef.current.setOptions({
        fillColor: fillColor,
        strokeColor: strokeColor,
        fillOpacity: fillOpacity,
        strokeWeight: strokeWeight
      });

      if (markerRef.current) {
        markerRef.current.setOptions({
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: strokeColor,
            fillOpacity: 1,
            strokeColor: "#ffffff",
            strokeWeight: 2
          }
        });
      }
    }
  }, [fillColor, strokeColor, fillOpacity, strokeWeight]);

  // Clear drawing
  const clearDrawing = () => {
    removeCircle();
    setCenter(null);
    setIsDrawing(false);
    if (map) {
      map.setOptions({ draggableCursor: "" });
    }
  };

  // Save radius data
  const handleSave = () => {
    if (!center || !user) return;

    const radiusData: RadiusData = {
      center,
      radius,
      unit,
      fillColor,
      strokeColor,
      area: calculateArea(radius),
    };

    const toolDataItem: ToolDataItem = {
      id: `radius_${Date.now()}`,
      name: saveName || `Radius - ${new Date().toLocaleString()}`,
      type: "radius",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: user.id,
      data: radiusData,
      metadata: {
        description: saveDescription,
        color: fillColor,
      },
    };

    dispatch(addToolData(toolDataItem));

    setShowSaveDialog(false);
    setSaveName("");
    setSaveDescription("");

    // Show success message
    const successMsg = document.createElement("div");
    successMsg.className =
      "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50";
    successMsg.textContent = "✓ Radius saved successfully!";
    document.body.appendChild(successMsg);
    setTimeout(() => successMsg.remove(), 3000);
  };

  // Load saved item
  const loadSavedItem = (item: ToolDataItem) => {
    const data = item.data as RadiusData;
    setCenter(data.center);
    setRadius(data.radius);
    setUnit(data.unit);
    setFillColor(data.fillColor);
    setStrokeColor(data.strokeColor);
    createCircle(data.center, data.radius);
    setShowHistory(false);
  };

  // Delete saved item
  const deleteSavedItem = (id: string) => {
    if (window.confirm("Are you sure you want to delete this saved radius?")) {
      dispatch(deleteToolData(id));
    }
  };

  // Notify parent component about data changes
  useEffect(() => {
    if (onDataChange) {
      onDataChange(center !== null);
    }
  }, [center, onDataChange]);

  // Cleanup on unmount or when not drawing
  useEffect(() => {
    if (!isDrawing && clickListenerRef.current) {
      google.maps.event.removeListener(clickListenerRef.current);
      clickListenerRef.current = null;
    }
  }, [isDrawing]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (clickListenerRef.current) {
        google.maps.event.removeListener(clickListenerRef.current);
      }
      removeCircle();
      if (map) {
        map.setOptions({ draggableCursor: "" });
      }
    };
  }, [map]);

  if (!isActive) return null;

  return (
    <div className="absolute top-20 right-4 bg-white rounded-lg shadow-xl p-5 w-96 z-10 max-h-[calc(100vh-6rem)] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b">
        <h3 className="text-xl font-bold text-gray-900 flex items-center">
          <span className="text-2xl mr-2">⭕</span>
          Radius Tool
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="View saved items"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* History View */}
      {showHistory ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-900">
              Saved Radii ({savedItems.length})
            </h4>
            <button
              onClick={() => setShowHistory(false)}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Back to Tool
            </button>
          </div>

          {savedItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <svg
                className="w-12 h-12 mx-auto mb-2 opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p>No saved radii yet</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {savedItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        Radius: {(item.data.radius / 1000).toFixed(2)} km
                      </div>
                      <div className="text-sm text-gray-600">
                        Area: {(item.data.area / 1000000).toFixed(2)} km²
                      </div>
                    </div>
                    <div className="flex space-x-1 ml-2">
                      <button
                        onClick={() => loadSavedItem(item)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                        title="Load"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteSavedItem(item.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Main Tool View */
        <div className="space-y-4">
          {/* Draw Button */}
          {!center && (
            <button
              onClick={startDrawing}
              disabled={isDrawing}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                isDrawing
                  ? "bg-blue-100 text-blue-600 cursor-wait animate-pulse"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg"
              }`}
            >
              {isDrawing ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Click on map to place circle
                </span>
              ) : (
                "🎯 Start Drawing"
              )}
            </button>
          )}

          {/* Controls when circle exists */}
          {center && (
            <>
              {/* Radius Input */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Radius
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={getDisplayRadius()}
                    onChange={(e) =>
                      setRadiusFromDisplay(parseFloat(e.target.value) || 0)
                    }
                    min="0"
                    step="0.1"
                    className="flex-1 px-4 py-2.5 border-2 border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-semibold text-lg"
                  />
                  <select
                    value={unit}
                    onChange={(e) =>
                      setUnit(e.target.value as "km" | "m" | "mi")
                    }
                    className="px-4 py-2.5 border-2 border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 font-semibold bg-white"
                  >
                    <option value="m">meters</option>
                    <option value="km">km</option>
                    <option value="mi">miles</option>
                  </select>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="text-xs font-medium text-green-700 mb-1">
                    Area
                  </div>
                  <div className="text-lg font-bold text-green-900">
                    {(calculateArea(radius) / 1000000).toFixed(2)} km²
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <div className="text-xs font-medium text-purple-700 mb-1">
                    Perimeter
                  </div>
                  <div className="text-lg font-bold text-purple-900">
                    {(calculatePerimeter(radius) / 1000).toFixed(2)} km
                  </div>
                </div>
              </div>

              {/* Coordinates */}
              <div className="p-3 bg-gray-50 rounded-lg text-xs">
                <div className="font-medium text-gray-700 mb-1">
                  Center Coordinates
                </div>
                <div className="text-gray-600 font-mono">
                  {center.lat.toFixed(6)}, {center.lng.toFixed(6)}
                </div>
              </div>

              {/* Advanced Settings Toggle */}
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center"
              >
                {showAdvanced ? "Hide" : "Show"} Advanced Settings
                <svg
                  className={`w-4 h-4 ml-2 transition-transform ${
                    showAdvanced ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Advanced Settings */}
              {showAdvanced && (
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  {/* Color Pickers */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fill Color
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={fillColor}
                          onChange={(e) => setFillColor(e.target.value)}
                          className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={fillColor}
                          onChange={(e) => setFillColor(e.target.value)}
                          className="flex-1 px-2 py-1 text-sm border rounded font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Stroke Color
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={strokeColor}
                          onChange={(e) => setStrokeColor(e.target.value)}
                          className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={strokeColor}
                          onChange={(e) => setStrokeColor(e.target.value)}
                          className="flex-1 px-2 py-1 text-sm border rounded font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Opacity Slider */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fill Opacity: {(fillOpacity * 100).toFixed(0)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={fillOpacity}
                      onChange={(e) =>
                        setFillOpacity(parseFloat(e.target.value))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Stroke Weight */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stroke Weight: {strokeWeight}px
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={strokeWeight}
                      onChange={(e) =>
                        setStrokeWeight(parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => setShowSaveDialog(true)}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  💾 Save
                </button>
                <button
                  onClick={clearDrawing}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  🗑️ Clear
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">💾</span>
              Save Radius
            </h4>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder="e.g., Downtown Service Area"
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={saveDescription}
                  onChange={(e) => setSaveDescription(e.target.value)}
                  placeholder="Add notes about this radius area..."
                  rows={3}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                />
              </div>

              {/* Preview */}
              <div className="p-3 bg-gray-50 rounded-lg border">
                <div className="text-xs font-medium text-gray-600 mb-2">
                  Preview
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Radius:</span>
                    <span className="ml-2 font-semibold">
                      {getDisplayRadius()} {unit}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Area:</span>
                    <span className="ml-2 font-semibold">
                      {(calculateArea(radius) / 1000000).toFixed(2)} km²
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowSaveDialog(false);
                  setSaveName("");
                  setSaveDescription("");
                }}
                className="flex-1 py-2.5 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!saveName.trim()}
                className="flex-1 py-2.5 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-semibold transition-colors shadow-md"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RadiusDrawingTool;
