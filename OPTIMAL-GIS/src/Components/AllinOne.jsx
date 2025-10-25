// /* eslint-disable no-unused-vars */
// import { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   IconButton,
//   Paper,
//   Tabs,
//   Tab,
//   useTheme,
//   alpha,
// } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import { useNavigate } from "react-router-dom";

// // Import tab components (Tabs versions)
// import DistanceMeasurementTab from "./Tabs/DistanceMeasurementTab";
// import PolygonDrawingTab from "./Tabs/PolygonDrawingTab";
// import InfrastructureTab from "./Tabs/InfrastructureTab";
// import BoundariesTab from "./Tabs/BoundariesTab";
// import ElevationTab from "./Tabs/ElevationTab";

// export default function ToolContainer() {
//   const navigate = useNavigate();
//   const mapRef = useRef(null);
//   const [map, setMap] = useState(null);
//   const [activeTab, setActiveTab] = useState(0);
//   const theme = useTheme();

//   // Initialize Map
//   useEffect(() => {
//     if (!mapRef.current || map) return;

//     const initMap = new window.google.maps.Map(mapRef.current, {
//       center: { lat: 22.5, lng: 78.9 },
//       zoom: 5,
//       gestureHandling: "greedy",
//       mapTypeId: window.google.maps.MapTypeId.HYBRID,
//     });
//     setMap(initMap);
//   }, [mapRef, map]);

//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue);
//   };

//   // Render left panel content based on active tab
//   const renderTabContent = () => {
//     switch (activeTab) {
//       case 0:
//         return <DistanceMeasurementTab map={map} />;
//       case 1:
//         return <PolygonDrawingTab map={map} />;
//       case 2:
//         return <InfrastructureTab map={map} />;
//       case 3:
//         return <BoundariesTab map={map} />;
//       case 4:
//         return <ElevationTab map={map} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <Box
//       sx={{
//         height: "90vh",
//         width: "100vw",
//         display: "flex",
//         flexDirection: "column",
//         bgcolor: "#fafafa",
//         fontFamily:
//           "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
//       }}
//     >
//       {/* Modern Header */}
//       <Paper
//         elevation={0}
//         sx={{
//           background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//           color: "white",
//           borderRadius: 0,
//           position: "relative",
//           zIndex: 10,
//         }}
//       >
//         <Box sx={{ p: 3, display: "flex", alignItems: "center", gap: 3 }}>
//           <IconButton
//             onClick={() => navigate(-1)}
//             sx={{
//               color: "white",
//               backgroundColor: "rgba(255, 255, 255, 0.15)",
//               backdropFilter: "blur(10px)",
//               border: "1px solid rgba(255, 255, 255, 0.2)",
//               width: 48,
//               height: 48,
//               transition: "all 0.2s ease",
//               "&:hover": {
//                 backgroundColor: "rgba(255, 255, 255, 0.25)",
//                 transform: "translateY(-1px)",
//               },
//             }}
//           >
//             <ArrowBackIcon />
//           </IconButton>

//           <Box>
//             <Typography
//               variant="h4"
//               sx={{
//                 fontWeight: 700,
//                 fontSize: "1.75rem",
//                 letterSpacing: "-0.025em",
//                 mb: 0.5,
//                 background: "linear-gradient(45deg, #ffffff 30%, #e8eaf6 90%)",
//                 backgroundClip: "text",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//               }}
//             >
//               Map Studio Pro
//             </Typography>
//             <Typography
//               variant="body2"
//               sx={{
//                 color: "rgba(255, 255, 255, 0.85)",
//                 fontSize: "0.875rem",
//                 fontWeight: 400,
//               }}
//             >
//               Advanced geospatial analysis and visualization
//             </Typography>
//           </Box>
//         </Box>
//       </Paper>

//       {/* Modern Navigation Tabs */}
//       <Paper
//         elevation={0}
//         sx={{
//           backgroundColor: "white",
//           borderRadius: 0,
//           borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
//           position: "relative",
//         }}
//       >
//         <Box sx={{ px: 3 }}>
//           <Tabs
//             value={activeTab}
//             onChange={handleTabChange}
//             variant="scrollable"
//             scrollButtons="auto"
//             sx={{
//               minHeight: 56,
//               "& .MuiTab-root": {
//                 minHeight: 56,
//                 textTransform: "none",
//                 fontSize: "0.875rem",
//                 fontWeight: 600,
//                 color: "#64748b",
//                 minWidth: 140,
//                 borderRadius: "8px 8px 0 0",
//                 margin: "0 2px",
//                 transition: "all 0.2s ease",
//                 position: "relative",
//                 "&.Mui-selected": {
//                   color: "#1976d2",
//                   backgroundColor: "rgba(25, 118, 210, 0.04)",
//                 },
//                 "&:hover": {
//                   backgroundColor: "rgba(25, 118, 210, 0.02)",
//                   color: "#1976d2",
//                 },
//               },
//               "& .MuiTabs-indicator": {
//                 height: 3,
//                 borderRadius: "2px 2px 0 0",
//                 background: "linear-gradient(90deg, #667eea, #764ba2)",
//               },
//             }}
//           >
//             <Tab
//               label={
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <span>📏</span>
//                   <span>Distance</span>
//                 </Box>
//               }
//             />
//             <Tab
//               label={
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <span>🔷</span>
//                   <span>Polygon</span>
//                 </Box>
//               }
//             />
//             <Tab
//               label={
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <span>🏗️</span>
//                   <span>Infrastructure</span>
//                 </Box>
//               }
//             />
//             <Tab
//               label={
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <span>🗺️</span>
//                   <span>Boundaries</span>
//                 </Box>
//               }
//             />
//             <Tab
//               label={
//                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                   <span>⛰️</span>
//                   <span>Elevation</span>
//                 </Box>
//               }
//             />
//           </Tabs>
//         </Box>
//       </Paper>

//       {/* Main Content */}
//       <Box
//         sx={{
//           flex: 1,
//           display: "flex",
//           gap: 2,
//           p: 3,
//           overflow: "hidden",
//         }}
//       >
//         {/* Controls Panel */}
//         <Paper
//           elevation={0}
//           sx={{
//             width: 480,
//             borderRadius: "16px",
//             overflow: "hidden",
//             backgroundColor: "white",
//             border: "1px solid rgba(0, 0, 0, 0.06)",
//             boxShadow: "0 4px 24px rgba(0, 0, 0, 0.04)",
//             position: "relative",
//           }}
//         >
//           <Box
//             sx={{
//               height: 4,
//               background:
//                 activeTab === 0
//                   ? "linear-gradient(90deg, #667eea, #764ba2)"
//                   : activeTab === 1
//                   ? "linear-gradient(90deg, #f093fb, #f5576c)"
//                   : activeTab === 2
//                   ? "linear-gradient(90deg, #4facfe, #00f2fe)"
//                   : activeTab === 3
//                   ? "linear-gradient(90deg, #43e97b, #38f9d7)"
//                   : "linear-gradient(90deg, #fa709a, #fee140)",
//             }}
//           />
//           <Box
//             sx={{
//               p: 3,
//               height: "calc(100% - 4px)",
//               overflowY: "auto",
//               "&::-webkit-scrollbar": {
//                 width: 6,
//               },
//               "&::-webkit-scrollbar-track": {
//                 backgroundColor: "rgba(0, 0, 0, 0.04)",
//                 borderRadius: 3,
//               },
//               "&::-webkit-scrollbar-thumb": {
//                 backgroundColor: "rgba(25, 118, 210, 0.2)",
//                 borderRadius: 3,
//                 "&:hover": {
//                   backgroundColor: "rgba(25, 118, 210, 0.3)",
//                 },
//               },
//             }}
//           >
//             {renderTabContent()}
//           </Box>
//         </Paper>

//         {/* Map Container */}
//         <Paper
//           elevation={0}
//           sx={{
//             flex: 1,
//             borderRadius: "16px",
//             overflow: "hidden",
//             position: "relative",
//             backgroundColor: "white",
//             border: "1px solid rgba(0, 0, 0, 0.06)",
//             boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
//             transition: "box-shadow 0.2s ease",
//             "&:hover": {
//               boxShadow: "0 12px 40px rgba(0, 0, 0, 0.12)",
//             },
//           }}
//         >
//           {!map && (
//             <Box
//               sx={{
//                 position: "absolute",
//                 top: 0,
//                 left: 0,
//                 right: 0,
//                 bottom: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 backgroundColor: "rgba(255, 255, 255, 0.9)",
//                 zIndex: 10,
//               }}
//             >
//               <Box
//                 sx={{
//                   width: 40,
//                   height: 40,
//                   border: "3px solid rgba(25, 118, 210, 0.2)",
//                   borderTop: "3px solid #1976d2",
//                   borderRadius: "50%",
//                   animation: "spin 1s linear infinite",
//                   "@keyframes spin": {
//                     "0%": { transform: "rotate(0deg)" },
//                     "100%": { transform: "rotate(360deg)" },
//                   },
//                 }}
//               />
//             </Box>
//           )}

//           <div
//             ref={mapRef}
//             style={{
//               width: "100%",
//               height: "100%",
//               borderRadius: "16px",
//             }}
//           />
//         </Paper>
//       </Box>
//     </Box>
//   );
// }
