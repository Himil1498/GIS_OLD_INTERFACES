import React, { useEffect, useRef, useState } from "react";
import "./MapComponent.css";

const MapComponent = () => {
  const mapRef = useRef(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [mapStyle, setMapStyle] = useState("standard");
  const [selectedNode, setSelectedNode] = useState(null);
  const [drawingMode, setDrawingMode] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const highlightMarkerRef = useRef(null);
  const drawingMarkersRef = useRef([]);
  const drawingShapesRef = useRef([]);
  const drawingModeRef = useRef(null);

  const MAP_CONFIG = {
    sdkKey: "8956e55f92f8b202fcc5a9137b658db7",
    center: { lng: 77.209, lat: 28.6139 },
    zoom: 12
  };

  const networkNodes = [
    {
      lng: 77.209,
      lat: 28.6139,
      name: "Delhi PoP",
      status: "Active",
      capacity: "10 Gbps",
      uptime: "99.9%",
      connections: 3,
      type: "primary"
    },
    {
      lng: 77.3178,
      lat: 28.4089,
      name: "Gurgaon Node",
      status: "Active",
      capacity: "5 Gbps",
      uptime: "99.8%",
      connections: 2,
      type: "secondary"
    },
    {
      lng: 77.391,
      lat: 28.5355,
      name: "Noida Node",
      status: "Active",
      capacity: "8 Gbps",
      uptime: "99.9%",
      connections: 2,
      type: "secondary"
    },
    {
      lng: 77.1025,
      lat: 28.7041,
      name: "North Delhi Node",
      status: "Maintenance",
      capacity: "6 Gbps",
      uptime: "98.5%",
      connections: 1,
      type: "secondary"
    }
  ];

  // Calculate distance between two points (Haversine formula)
  const calculateDistance = (point1, point2) => {
    const R = 6371;
    const dLat = ((point2.lat - point1.lat) * Math.PI) / 180;
    const dLng = ((point2.lng - point1.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((point1.lat * Math.PI) / 180) *
        Math.cos((point2.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Calculate polygon area (approximate using Shoelace formula)
  const calculatePolygonArea = (points) => {
    let area = 0;
    const n = points.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      area += points[i].lng * points[j].lat;
      area -= points[j].lng * points[i].lat;
    }
    area = Math.abs(area) / 2;
    return area * 12365;
  };

  // Distance Tool Handler
  const handleDistanceClick = (lngLat) => {
    const marker = new window.mappls.Marker({
      position: lngLat,
      map: mapRef.current,
      icon: {
        html: `<div style="width: 12px; height: 12px; background: #ef4444; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
        width: 12,
        height: 12
      }
    });

    drawingMarkersRef.current.push(marker);

    if (drawingMarkersRef.current.length >= 2) {
      const points = drawingMarkersRef.current.map((m) => m.getPosition());

      const line = new window.mappls.Polyline({
        path: points,
        strokeColor: "#ef4444",
        strokeWeight: 3,
        strokeOpacity: 0.8,
        map: mapRef.current
      });

      drawingShapesRef.current.push(line);

      const distance = calculateDistance(points[0], points[1]);

      const midLat = (points[0].lat + points[1].lat) / 2;
      const midLng = (points[0].lng + points[1].lng) / 2;

      const label = new window.mappls.Marker({
        position: { lng: midLng, lat: midLat },
        map: mapRef.current,
        icon: {
          html: `<div style="background: white; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.3); white-space: nowrap;">${distance.toFixed(
            2
          )} km</div>`,
          width: 80,
          height: 24
        }
      });

      drawingShapesRef.current.push(label);
      setMeasurements((prev) => [
        ...prev,
        { type: "distance", value: distance.toFixed(2) }
      ]);

      drawingMarkersRef.current = [];
    }
  };

  // Polygon Tool Handler
  const handlePolygonClick = (lngLat) => {
    const marker = new window.mappls.Marker({
      position: lngLat,
      map: mapRef.current,
      icon: {
        html: `<div style="width: 10px; height: 10px; background: #3b82f6; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
        width: 10,
        height: 10
      }
    });

    drawingMarkersRef.current.push(marker);

    if (drawingMarkersRef.current.length >= 3) {
      const points = drawingMarkersRef.current.map((m) => m.getPosition());

      const polygon = new window.mappls.Polygon({
        paths: points,
        strokeColor: "#3b82f6",
        strokeWeight: 2,
        fillColor: "#3b82f6",
        fillOpacity: 0.2,
        map: mapRef.current
      });

      drawingShapesRef.current.push(polygon);

      const area = calculatePolygonArea(points);
      setMeasurements((prev) => [
        ...prev,
        { type: "polygon", value: area.toFixed(2) }
      ]);

      alert(`Polygon created! Approximate area: ${area.toFixed(2)} km²`);

      drawingMarkersRef.current = [];
      setDrawingMode(null);
      drawingModeRef.current = null;
    }
  };

  // Circle Tool Handler
  const handleCircleClick = (lngLat) => {
    if (drawingMarkersRef.current.length === 0) {
      const marker = new window.mappls.Marker({
        position: lngLat,
        map: mapRef.current,
        icon: {
          html: `<div style="width: 12px; height: 12px; background: #10b981; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
          width: 12,
          height: 12
        }
      });
      drawingMarkersRef.current.push(marker);
    } else {
      const center = drawingMarkersRef.current[0].getPosition();
      const radius = calculateDistance(center, lngLat) * 1000;

      const circle = new window.mappls.Circle({
        center: center,
        radius: radius,
        strokeColor: "#10b981",
        strokeWeight: 2,
        fillColor: "#10b981",
        fillOpacity: 0.15,
        map: mapRef.current
      });

      drawingShapesRef.current.push(circle);

      const label = new window.mappls.Marker({
        position: lngLat,
        map: mapRef.current,
        icon: {
          html: `<div style="background: white; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.3); white-space: nowrap;">R: ${(
            radius / 1000
          ).toFixed(2)} km</div>`,
          width: 100,
          height: 24
        }
      });

      drawingShapesRef.current.push(label);
      setMeasurements((prev) => [
        ...prev,
        { type: "circle", value: (radius / 1000).toFixed(2) }
      ]);

      drawingMarkersRef.current = [];
      setDrawingMode(null);
      drawingModeRef.current = null;
    }
  };

  useEffect(() => {
    const loadMapScript = () => {
      return new Promise((resolve, reject) => {
        if (window.mappls) return resolve();

        const script = document.createElement("script");
        script.src = `https://apis.mappls.com/advancedmaps/api/${MAP_CONFIG.sdkKey}/map_sdk?layer=vector&v=3.0&callback=initMapAllFeatures`;
        script.async = true;
        script.defer = true;

        window.initMapAllFeatures = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Mappls SDK"));
        document.head.appendChild(script);
      });
    };

    const initializeMap = async () => {
      try {
        await loadMapScript();

        if (window.mappls) {
          const map = new window.mappls.Map("map", {
            center: MAP_CONFIG.center,
            zoom: MAP_CONFIG.zoom,
            zoomControl: true,
            location: true
          });

          mapRef.current = map;
          setIsMapLoaded(true);
          setError(null);

          const fiberConnections = [
            [
              { lng: 77.209, lat: 28.6139 },
              { lng: 77.3178, lat: 28.4089 }
            ],
            [
              { lng: 77.209, lat: 28.6139 },
              { lng: 77.391, lat: 28.5355 }
            ],
            [
              { lng: 77.209, lat: 28.6139 },
              { lng: 77.1025, lat: 28.7041 }
            ]
          ];

          fiberConnections.forEach((path) => {
            new window.mappls.Polyline({
              path: path,
              strokeColor: "#ef4444",
              strokeWeight: 4,
              strokeOpacity: 0.8,
              map
            });

            new window.mappls.Polyline({
              path: path,
              strokeColor: "#ffffff",
              strokeWeight: 2,
              strokeOpacity: 0.6,
              strokeDasharray: [8, 8],
              map
            });
          });

          new window.mappls.Polygon({
            paths: [
              { lng: 77.19, lat: 28.6 },
              { lng: 77.23, lat: 28.6 },
              { lng: 77.23, lat: 28.64 },
              { lng: 77.19, lat: 28.64 }
            ],
            strokeColor: "#3b82f6",
            strokeWeight: 2,
            fillColor: "#3b82f6",
            fillOpacity: 0.12,
            map
          });

          networkNodes.forEach((node) => {
            if (node.status === "Active") {
              new window.mappls.Circle({
                center: { lng: node.lng, lat: node.lat },
                radius: node.type === "primary" ? 8000 : 5000,
                strokeColor: "#10b981",
                strokeWeight: 1,
                strokeOpacity: 0.6,
                fillColor: "#10b981",
                fillOpacity: 0.05,
                map
              });
            }
          });

          networkNodes.forEach((node) => {
            const statusColor =
              node.status === "Active" ? "#10b981" : "#f59e0b";
            const bgColor = node.type === "primary" ? "#ef4444" : statusColor;
            const icon = node.type === "primary" ? "🏢" : "📡";

            const nodeMarker = new window.mappls.Marker({
              position: { lng: node.lng, lat: node.lat },
              map,
              title: node.name,
              icon: {
                html: `<div style="background: ${bgColor}; color: white; padding: 6px 12px; border-radius: 16px; font-size: 11px; font-weight: 700; box-shadow: 0 2px 6px rgba(0,0,0,0.3); white-space: nowrap;">${icon} ${
                  node.name.split(" ")[0]
                }</div>`,
                width: 120,
                height: 32
              }
            });

            nodeMarker.addListener("click", () => {
              setSelectedNode(node);

              if (highlightMarkerRef.current) {
                highlightMarkerRef.current.remove();
              }

              const highlightMarker = new window.mappls.Marker({
                position: { lng: node.lng, lat: node.lat },
                map,
                icon: {
                  html: `
                    <div style="position: relative; width: 60px; height: 60px;">
                      <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 40px;
                        height: 40px;
                        background: ${statusColor};
                        border-radius: 50%;
                        opacity: 0.3;
                        animation: pulse 2s infinite;
                      "></div>
                      <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 20px;
                        height: 20px;
                        background: ${statusColor};
                        border: 3px solid white;
                        border-radius: 50%;
                        box-shadow: 0 0 10px rgba(0,0,0,0.3);
                      "></div>
                    </div>
                    <style>
                      @keyframes pulse {
                        0% {
                          transform: translate(-50%, -50%) scale(1);
                          opacity: 0.6;
                        }
                        50% {
                          transform: translate(-50%, -50%) scale(1.5);
                          opacity: 0.2;
                        }
                        100% {
                          transform: translate(-50%, -50%) scale(2);
                          opacity: 0;
                        }
                      }
                    </style>
                  `,
                  width: 60,
                  height: 60,
                  offset: [0, 0]
                }
              });

              highlightMarkerRef.current = highlightMarker;

              new window.mappls.InfoWindow({
                map: map,
                position: { lng: node.lng, lat: node.lat },
                content: `
                  <div style="padding: 12px; min-width: 200px; font-family: system-ui;">
                    <h3 style="margin: 0 0 10px 0; color: #1e40af; font-size: 16px;">${
                      node.name
                    }</h3>
                    <div style="background: #f3f4f6; padding: 8px; border-radius: 6px; margin-bottom: 8px;">
                      <p style="margin: 4px 0; font-size: 13px;">
                        <strong>Status:</strong> 
                        <span style="color: ${statusColor}; font-weight: 600;">● ${
                  node.status
                }</span>
                      </p>
                      <p style="margin: 4px 0; font-size: 13px;">
                        <strong>Capacity:</strong> ${node.capacity}
                      </p>
                      <p style="margin: 4px 0; font-size: 13px;">
                        <strong>Uptime:</strong> ${node.uptime}
                      </p>
                      <p style="margin: 4px 0; font-size: 13px;">
                        <strong>Connections:</strong> ${node.connections} nodes
                      </p>
                    </div>
                    <p style="margin: 4px 0; font-size: 11px; color: #6b7280;">
                      Type: ${
                        node.type === "primary"
                          ? "Primary PoP"
                          : "Secondary Node"
                      }
                    </p>
                  </div>
                `
              });
            });
          });

          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (position) => {
                const userLatLng = {
                  lng: position.coords.longitude,
                  lat: position.coords.latitude
                };
                new window.mappls.Marker({
                  position: userLatLng,
                  map,
                  title: "Your Location",
                  icon: {
                    html: `<div style="background: #8b5cf6; color: white; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">📍 You</div>`,
                    width: 80,
                    height: 32
                  }
                });
              },
              (err) => console.log("Geolocation not available")
            );
          }

          map.on("click", (e) => {
            console.log("Map clicked at:", e.lngLat);
            const currentMode = drawingModeRef.current;

            if (currentMode === "distance") {
              handleDistanceClick(e.lngLat);
            } else if (currentMode === "polygon") {
              handlePolygonClick(e.lngLat);
            } else if (currentMode === "circle") {
              handleCircleClick(e.lngLat);
            }
          });

          try {
            if (window.mappls.ScaleControl) {
              map.addControl(new window.mappls.ScaleControl(), "bottom-left");
            }
            if (window.mappls.FullscreenControl) {
              map.addControl(
                new window.mappls.FullscreenControl(),
                "top-right"
              );
            }
          } catch (e) {
            console.log("Some controls not available");
          }

          console.log("Map initialized successfully!");
        }
      } catch (err) {
        setError(err.message);
        console.error("Map initialization error:", err);
      }
    };

    initializeMap();

    return () => {
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (e) {
          console.log("Map cleanup");
        }
      }
    };
  }, []);

  const handleStyleChange = (style) => {
    if (!mapRef.current) return;

    try {
      setMapStyle(style);
      if (mapRef.current.setStyle) {
        mapRef.current.setStyle(style);
      }
    } catch (e) {
      console.log("Style change not supported");
    }
  };

  const clearDrawings = () => {
    drawingMarkersRef.current.forEach((marker) => marker.remove());
    drawingShapesRef.current.forEach((shape) => {
      if (shape.remove) shape.remove();
    });
    drawingMarkersRef.current = [];
    drawingShapesRef.current = [];
    setMeasurements([]);
    setDrawingMode(null);
    drawingModeRef.current = null;
  };

  const toggleDrawingMode = (mode) => {
    if (drawingMode === mode) {
      setDrawingMode(null);
      drawingModeRef.current = null;
      drawingMarkersRef.current = [];
    } else {
      setDrawingMode(mode);
      drawingModeRef.current = mode;
      drawingMarkersRef.current = [];
    }
  };

  const panToNode = (node) => {
    if (!mapRef.current) return;

    if (highlightMarkerRef.current) {
      highlightMarkerRef.current.remove();
    }

    try {
      mapRef.current.flyTo({
        center: { lng: node.lng, lat: node.lat },
        zoom: 14
      });
      setSelectedNode(node);

      setTimeout(() => {
        const statusColor = node.status === "Active" ? "#10b981" : "#f59e0b";

        const highlightMarker = new window.mappls.Marker({
          position: { lng: node.lng, lat: node.lat },
          map: mapRef.current,
          icon: {
            html: `
              <div style="position: relative; width: 60px; height: 60px;">
                <div style="
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                  width: 40px;
                  height: 40px;
                  background: ${statusColor};
                  border-radius: 50%;
                  opacity: 0.3;
                  animation: pulse 2s infinite;
                "></div>
                <div style="
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                  width: 20px;
                  height: 20px;
                  background: ${statusColor};
                  border: 3px solid white;
                  border-radius: 50%;
                  box-shadow: 0 0 10px rgba(0,0,0,0.3);
                "></div>
              </div>
              <style>
                @keyframes pulse {
                  0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 0.6;
                  }
                  50% {
                    transform: translate(-50%, -50%) scale(1.5);
                    opacity: 0.2;
                  }
                  100% {
                    transform: translate(-50%, -50%) scale(2);
                    opacity: 0;
                  }
                }
              </style>
            `,
            width: 60,
            height: 60,
            offset: [0, 0]
          }
        });

        highlightMarkerRef.current = highlightMarker;

        new window.mappls.InfoWindow({
          map: mapRef.current,
          position: { lng: node.lng, lat: node.lat },
          content: `
            <div style="padding: 12px; min-width: 200px; font-family: system-ui;">
              <h3 style="margin: 0 0 10px 0; color: #1e40af; font-size: 16px;">${
                node.name
              }</h3>
              <div style="background: #f3f4f6; padding: 8px; border-radius: 6px; margin-bottom: 8px;">
                <p style="margin: 4px 0; font-size: 13px;">
                  <strong>Status:</strong> 
                  <span style="color: ${statusColor}; font-weight: 600;">● ${
            node.status
          }</span>
                </p>
                <p style="margin: 4px 0; font-size: 13px;">
                  <strong>Capacity:</strong> ${node.capacity}
                </p>
                <p style="margin: 4px 0; font-size: 13px;">
                  <strong>Uptime:</strong> ${node.uptime}
                </p>
                <p style="margin: 4px 0; font-size: 13px;">
                  <strong>Connections:</strong> ${node.connections} nodes
                </p>
              </div>
              <p style="margin: 4px 0; font-size: 11px; color: #6b7280;">
                Type: ${
                  node.type === "primary" ? "Primary PoP" : "Secondary Node"
                }
              </p>
            </div>
          `
        });
      }, 500);
    } catch (e) {
      mapRef.current.panTo({ lng: node.lng, lat: node.lat });
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1 className="header-title">🌐 Telecom Network Monitoring</h1>
          <p className="header-subtitle">
            Real-time Network Infrastructure Map
          </p>
        </div>
      </header>

      <div className="main-content">
        <div className="map-wrapper">
          <div className="control-panel">
            <div className="control-panel-content">
              <div className="status-section">
                <span className="status-label">Map Status:</span>
                {isMapLoaded ? (
                  <span className="status-badge status-active">
                    <span className="status-indicator"></span>Active
                  </span>
                ) : (
                  <span className="status-badge status-loading">
                    <span className="status-indicator loading"></span>Loading...
                  </span>
                )}
              </div>
              <div className="zoom-info">Zoom: Level {MAP_CONFIG.zoom}</div>
            </div>
          </div>

          {error && (
            <div className="error-container">
              <div className="error-content">
                <h3 className="error-title">Error loading map</h3>
                <p className="error-message">{error}</p>
                <p className="error-hint">Please check your SDK Key.</p>
              </div>
            </div>
          )}

          <div id="map" className="map-container"></div>

          {isMapLoaded && (
            <div
              style={{
                position: "absolute",
                top: "70px",
                left: "10px",
                background: "white",
                padding: "12px",
                borderRadius: "8px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                zIndex: 1000,
                maxWidth: "220px",
                maxHeight: "calc(100% - 140px)",
                overflowY: "auto"
              }}
            >
              <h4
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#1e40af"
                }}
              >
                🛠️ Drawing Tools
              </h4>

              <button
                onClick={() => toggleDrawingMode("distance")}
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "4px 0",
                  border: "none",
                  borderRadius: "6px",
                  background:
                    drawingMode === "distance" ? "#ef4444" : "#3b82f6",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                  transition: "all 0.2s"
                }}
              >
                {drawingMode === "distance"
                  ? "⏹️ Stop Distance"
                  : "📏 Distance Tool"}
              </button>

              <button
                onClick={() => toggleDrawingMode("polygon")}
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "4px 0",
                  border: "none",
                  borderRadius: "6px",
                  background: drawingMode === "polygon" ? "#ef4444" : "#8b5cf6",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                  transition: "all 0.2s"
                }}
              >
                {drawingMode === "polygon"
                  ? "⏹️ Stop Polygon"
                  : "🔷 Polygon Tool"}
              </button>

              <button
                onClick={() => toggleDrawingMode("circle")}
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "4px 0",
                  border: "none",
                  borderRadius: "6px",
                  background: drawingMode === "circle" ? "#ef4444" : "#10b981",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                  transition: "all 0.2s"
                }}
              >
                {drawingMode === "circle" ? "⏹️ Stop Circle" : "⭕ Circle Tool"}
              </button>

              <button
                onClick={clearDrawings}
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "4px 0",
                  border: "none",
                  borderRadius: "6px",
                  background: "#ef4444",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "600",
                  transition: "all 0.2s"
                }}
              >
                🗑️ Clear All
              </button>

              {drawingMode && (
                <div
                  style={{
                    marginTop: "10px",
                    padding: "8px",
                    background: "#fef3c7",
                    borderRadius: "6px",
                    fontSize: "11px",
                    color: "#92400e"
                  }}
                >
                  <strong>
                    {drawingMode === "distance" &&
                      "📏 Click 2 points to measure"}
                    {drawingMode === "polygon" &&
                      "🔷 Click 3+ points for polygon"}
                    {drawingMode === "circle" && "⭕ Click center, then radius"}
                  </strong>
                </div>
              )}

              {measurements.length > 0 && (
                <div
                  style={{
                    marginTop: "10px",
                    padding: "8px",
                    background: "#f0fdf4",
                    borderRadius: "6px",
                    fontSize: "11px"
                  }}
                >
                  <strong>Measurements:</strong>
                  {measurements.slice(-3).map((m, i) => (
                    <div key={i} style={{ marginTop: "4px" }}>
                      {m.type === "distance" && `📏 ${m.value} km`}
                      {m.type === "polygon" && `🔷 ${m.value} km²`}
                      {m.type === "circle" && `⭕ R: ${m.value} km`}
                    </div>
                  ))}
                </div>
              )}

              <h4
                style={{
                  margin: "12px 0 10px 0",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#1e40af",
                  paddingTop: "12px",
                  borderTop: "1px solid #e5e7eb"
                }}
              >
                📡 Network Nodes
              </h4>

              {networkNodes.map((node, idx) => {
                const statusColor =
                  node.status === "Active" ? "#10b981" : "#f59e0b";
                const isSelected = selectedNode?.name === node.name;

                return (
                  <div
                    key={idx}
                    onClick={() => panToNode(node)}
                    style={{
                      padding: "8px",
                      margin: "6px 0",
                      background: isSelected ? "#eff6ff" : "#f9fafb",
                      border: isSelected
                        ? "2px solid #3b82f6"
                        : "1px solid #e5e7eb",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected)
                        e.currentTarget.style.background = "#f3f4f6";
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected)
                        e.currentTarget.style.background = "#f9fafb";
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        marginBottom: "4px",
                        color: "#374151"
                      }}
                    >
                      {node.type === "primary" ? "🏢" : "📡"} {node.name}
                    </div>
                    <div style={{ fontSize: "10px", color: "#6b7280" }}>
                      <span style={{ color: statusColor, fontWeight: "bold" }}>
                        ●{" "}
                      </span>
                      {node.status} • {node.capacity}
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: "12px",
                  paddingTop: "12px",
                  borderTop: "1px solid #e5e7eb"
                }}
              >
                <label
                  style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "#374151",
                    display: "block",
                    marginBottom: "6px"
                  }}
                >
                  🗺️ Map Style:
                </label>
                <select
                  value={mapStyle}
                  onChange={(e) => handleStyleChange(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "6px 8px",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                    fontSize: "11px",
                    cursor: "pointer",
                    background: "white"
                  }}
                >
                  <option value="standard">Standard</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="night">Night Mode</option>
                </select>
              </div>

              <div
                style={{
                  marginTop: "12px",
                  padding: "8px",
                  background: "#f0fdf4",
                  borderRadius: "6px",
                  fontSize: "10px",
                  color: "#065f46"
                }}
              >
                <strong>Network Stats:</strong>
                <br />
                Active Nodes:{" "}
                {networkNodes.filter((n) => n.status === "Active").length}/
                {networkNodes.length}
                <br />
                Total Capacity:{" "}
                {networkNodes.reduce(
                  (sum, n) => sum + parseInt(n.capacity),
                  0
                )}{" "}
                Gbps
              </div>
            </div>
          )}

          <div className="info-panel">
            <div className="info-grid">
              <div className="info-item">
                <p className="info-label">Map Center</p>
                <p className="info-value">
                  {MAP_CONFIG.center.lng}, {MAP_CONFIG.center.lat}
                </p>
              </div>
              <div className="info-item">
                <p className="info-label">Coverage Area</p>
                <p className="info-value">Delhi NCR Region</p>
              </div>
              <div className="info-item">
                <p className="info-label">Network Type</p>
                <p className="info-value">Fiber Optic</p>
              </div>
            </div>
          </div>
        </div>

        <div className="instructions-card">
          <h3 className="instructions-title">✨ Features Available</h3>
          <ul className="instructions-list">
            <li>
              📏 <strong>Distance Tool:</strong> Click 2 points to measure
              distance between them
            </li>
            <li>
              🔷 <strong>Polygon Tool:</strong> Click 3+ points to draw coverage
              areas (auto-closes)
            </li>
            <li>
              ⭕ <strong>Circle Tool:</strong> Click center point, then click to
              set radius
            </li>
            <li>
              🗑️ <strong>Clear All:</strong> Remove all drawn shapes and
              measurements
            </li>
            <li>
              📍 <strong>Interactive Markers:</strong> Click nodes to see
              detailed information
            </li>
            <li>
              🔴 <strong>Fiber Routes:</strong> Visual fiber optic connections
              between nodes
            </li>
            <li>
              🔵 <strong>Coverage Zone:</strong> Blue polygon showing service
              coverage area
            </li>
            <li>
              🟢 <strong>Service Radius:</strong> Green circles showing node
              coverage (5-8km)
            </li>
            <li>
              💫 <strong>Highlight Effect:</strong> Pulsing markers on selected
              nodes
            </li>
            <li>
              📱 <strong>Your Location:</strong> Purple marker showing your
              current position
            </li>
            <li>
              🗺️ <strong>Map Styles:</strong> Switch between Standard, Hybrid,
              and Night modes
            </li>
            <li>
              🎯 <strong>Quick Navigation:</strong> Click node names in panel to
              zoom to location
            </li>
            <li>
              📊 <strong>Network Stats:</strong> Real-time capacity and status
              monitoring
            </li>
            <li>
              🖼️ <strong>Fullscreen:</strong> Expand map to fullscreen view
            </li>
            <li>
              📐 <strong>Scale Bar:</strong> Distance measurement reference
            </li>
          </ul>
          <p
            className="instructions-note"
            style={{ marginTop: "12px", fontSize: "13px" }}
          >
            💡 <strong>How to use tools:</strong>
            <br />• <strong>Distance:</strong> Activate tool → Click start point
            → Click end point → Distance shown
            <br />• <strong>Polygon:</strong> Activate tool → Click 3 or more
            points → Auto-completes on 3rd+ click
            <br />• <strong>Circle:</strong> Activate tool → Click center →
            Click edge point → Circle drawn
            <br />
            Get your SDK Key from{" "}
            <a
              href="https://apis.mappls.com/console/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mappls Console
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
