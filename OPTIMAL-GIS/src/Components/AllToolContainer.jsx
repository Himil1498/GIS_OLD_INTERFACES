// import { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Typography,
//   IconButton,
//   Paper,
//   Tabs,
//   Tab,
//   TextField,
//   useTheme,
//   Collapse,
//   Fab,
//   Fade,
// } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import MenuIcon from "@mui/icons-material/Menu";
// import { useNavigate, useSearchParams } from "react-router-dom";

// // Import tab components
// import DistanceMeasurementTab from "./Tabs/DistanceMeasurementTab";
// import PolygonDrawingTab from "./Tabs/PolygonDrawingTab";
// import InfrastructureTab from "./Tabs/InfrastructureTab";
// import BoundariesTab from "./Tabs/BoundariesTab";
// import ElevationTab from "./Tabs/ElevationTab";

// import useGoogleMapWithIndia from "./useGoogleMapWithIndia"; // your hook

// export default function AllToolContainer() {
//   const navigate = useNavigate();
//   const searchInputRef = useRef(null);
//   const [searchParams, setSearchParams] = useSearchParams();
//   const initialTab = parseInt(searchParams.get("tab") || "0", 10);

//   const [activeTab, setActiveTab] = useState(initialTab);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [sidebarWidth, setSidebarWidth] = useState(320);
//   const [isResizing, setIsResizing] = useState(false);

//   const theme = useTheme();

//   // Load Google Map safely using your hook
//   const { mapRef, map, loaded, error } = useGoogleMapWithIndia({
//     apiKey: "YOUR_GOOGLE_MAPS_API_KEY",
//   });

//   // Handle Tab Change
//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue);
//     setSearchParams({ tab: newValue });
//   };

//   useEffect(() => {
//     const tabFromUrl = parseInt(searchParams.get("tab") || "0", 10);
//     if (tabFromUrl !== activeTab) {
//       setActiveTab(tabFromUrl);
//     }
//   }, [searchParams]);

//   const handleBack = () => {
//     navigate("/network");
//   };

//   // SearchBox setup once map is loaded
//   useEffect(() => {
//     if (!loaded || !map || !searchInputRef.current) return;

//     const input = searchInputRef.current;
//     const searchBox = new window.google.maps.places.SearchBox(input);

//     map.addListener("bounds_changed", () => {
//       searchBox.setBounds(map.getBounds());
//     });

//     let markers = [];

//     searchBox.addListener("places_changed", () => {
//       const places = searchBox.getPlaces();
//       if (!places || places.length === 0) return;

//       markers.forEach((m) => m.setMap(null));
//       markers = [];

//       const bounds = new window.google.maps.LatLngBounds();
//       places.forEach((place) => {
//         if (!place.geometry || !place.geometry.location) return;

//         const marker = new window.google.maps.Marker({
//           map,
//           title: place.name,
//           position: place.geometry.location,
//         });
//         markers.push(marker);

//         if (place.geometry.viewport) bounds.union(place.geometry.viewport);
//         else bounds.extend(place.geometry.location);
//       });

//       map.fitBounds(bounds);
//     });
//   }, [loaded, map]);

//   const startResizing = (e) => {
//     setIsResizing(true);
//     e.preventDefault();
//   };

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       if (!isResizing) return;
//       let newWidth = e.clientX;
//       if (newWidth < 240) newWidth = 240;
//       if (newWidth > 600) newWidth = 600;
//       setSidebarWidth(newWidth);
//     };
//     const stopResizing = () => setIsResizing(false);

//     window.addEventListener("mousemove", handleMouseMove);
//     window.addEventListener("mouseup", stopResizing);
//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("mouseup", stopResizing);
//     };
//   }, [isResizing]);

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
//         height: "90.8vh",
//         width: "100vw",
//         display: "flex",
//         flexDirection: { xs: "column", md: "row" },
//         bgcolor: "#fafafa",
//       }}
//     >
//       {/* Sidebar */}
//       <Collapse in={sidebarOpen} orientation="horizontal" timeout={400}>
//         <Box
//           sx={{
//             width: { xs: "100%", md: sidebarWidth },
//             minWidth: { md: 400 },
//             maxWidth: { md: 600 },
//             height: { xs: "auto", md: "100%" },
//             display: "flex",
//             flexDirection: "column",
//             borderRight: { md: "1px solid rgba(0,0,0,0.1)" },
//             borderBottom: { xs: "1px solid rgba(0,0,0,0.1)", md: "none" },
//             boxShadow: "4px 0 12px rgba(0,0,0,0.08)",
//             backgroundColor: "white",
//             position: "relative",
//             zIndex: 10,
//           }}
//         >
//           {/* Header */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               px: 1,
//               py: 0.5,
//               borderBottom: "1px solid rgba(0,0,0,0.06)",
//               backgroundColor: "white",
//             }}
//           >
//             <IconButton size="small" color="primary" onClick={handleBack}>
//               <ArrowBackIcon />
//             </IconButton>
//             <Typography
//               variant="subtitle1"
//               sx={{ fontWeight: 600, ml: 1, flex: 1 }}
//             >
//               Tools
//             </Typography>
//             <IconButton
//               size="small"
//               onClick={() => setSidebarOpen(false)}
//               sx={{ color: "red" }}
//             >
//               ✖
//             </IconButton>
//           </Box>

//           {/* Tabs */}
//           <Tabs
//             value={activeTab}
//             onChange={handleTabChange}
//             variant="scrollable"
//             scrollButtons="auto"
//             allowScrollButtonsMobile
//             sx={{
//               minHeight: 36,
//               borderBottom: "1px solid rgba(0,0,0,0.06)",
//               "& .MuiTab-root": {
//                 minHeight: 36,
//                 textTransform: "none",
//                 fontSize: { xs: "0.7rem", md: "0.9rem" },
//                 fontWeight: 600,
//                 color: "#64748b",
//                 px: 1.5,
//                 "&.Mui-selected": { color: "#1976d2" },
//               },
//               "& .MuiTabs-indicator": {
//                 height: 2,
//                 background: "linear-gradient(90deg, #667eea, #764ba2)",
//               },
//             }}
//           >
//             <Tab label="📏 Distance" />
//             <Tab label="🔷 Polygon" />
//             <Tab label="🏗️ Infra" />
//             <Tab label="🗺️ Boundaries" />
//             <Tab label="⛰️ Elevation" />
//           </Tabs>

//           <Box sx={{ flex: 1, p: { xs: 1, md: 1.5 }, overflowY: "auto" }}>
//             <Fade in={true} timeout={400} key={activeTab}>
//               <Box>{renderTabContent()}</Box>
//             </Fade>
//           </Box>

//           {/* Resizer */}
//           <Box
//             onMouseDown={startResizing}
//             sx={{
//               display: { xs: "none", md: "block" },
//               position: "absolute",
//               top: 0,
//               right: 0,
//               width: 6,
//               height: "100%",
//               cursor: "col-resize",
//               "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" },
//             }}
//           />
//         </Box>
//       </Collapse>

//       {/* Map Area */}
//       <Box sx={{ flex: 1, position: "relative" }}>
//         {!sidebarOpen && (
//           <Fab
//             color="primary"
//             size="medium"
//             onClick={() => setSidebarOpen(true)}
//             sx={{
//               position: "absolute",
//               top: 9,
//               left: 190,
//               zIndex: 20,
//               boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
//             }}
//           >
//             <MenuIcon />
//           </Fab>
//         )}

//         {/* Search Box */}
//         <TextField
//           inputRef={searchInputRef}
//           placeholder="Search places..."
//           variant="outlined"
//           size="small"
//           sx={{
//             position: "absolute",
//             top: 10,
//             right: { xs: 16, md: 60 },
//             zIndex: 20,
//             width: { xs: "70%", sm: "260px", md: "320px" },
//             bgcolor: "white",
//             borderRadius: "999px",
//             "& .MuiOutlinedInput-root": { borderRadius: "999px", px: 1 },
//           }}
//         />

//         {/* Map Container */}
//         <Paper
//           sx={{
//             height: "100%",
//             width: "100%",
//             borderRadius: 0,
//             overflow: "hidden",
//             position: "relative",
//           }}
//         >
//           {!loaded && (
//             <Box
//               sx={{
//                 position: "absolute",
//                 inset: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 backgroundColor: "rgba(255,255,255,0.9)",
//                 zIndex: 10,
//               }}
//             >
//               Loading Google Maps...
//             </Box>
//           )}
//           <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
//         </Paper>

//         {error && <Typography color="error">{error}</Typography>}
//       </Box>
//     </Box>
//   );
// }

// AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ;

import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Tabs,
  Tab,
  TextField,
  Collapse,
  Fab,
  Fade
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate, useSearchParams } from "react-router-dom";

// Import tab components
import DistanceMeasurementTab from "./Tabs/DistanceMeasurementTab";
import PolygonDrawingTab from "./Tabs/PolygonDrawingTab";
import InfrastructureTab from "./Tabs/InfrastructureTab";
import BoundariesTab from "./Tabs/BoundariesTab";
import ElevationTab from "./Tabs/ElevationTab";

import useGoogleMapWithIndia from "./useGoogleMapWithIndia"; // your hook

export default function AllToolContainer() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = parseInt(searchParams.get("tab") || "0", 10);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);

  // Load Google Map safely using your hook
  const { mapRef, map, loaded, error } = useGoogleMapWithIndia({
    apiKey: "AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ",
    libraries: [] // no need for "places" anymore
  });

  // Handle Tab Change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setSearchParams({ tab: newValue });
  };

  useEffect(() => {
    const tabFromUrl = parseInt(searchParams.get("tab") || "0", 10);
    if (tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  const handleBack = () => {
    navigate("/network");
  };

  const startResizing = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      let newWidth = e.clientX;
      if (newWidth < 240) newWidth = 240;
      if (newWidth > 600) newWidth = 600;
      setSidebarWidth(newWidth);
    };
    const stopResizing = () => setIsResizing(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [isResizing]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return <BoundariesTab map={map} />;
      case 1:
        return <DistanceMeasurementTab map={map} />;
      case 2:
        return <PolygonDrawingTab map={map} />;
      case 3:
        return <InfrastructureTab map={map} />;
      case 4:
        return <ElevationTab map={map} />;
      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        height: "90.8vh",
        width: "100vw",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        bgcolor: "#fafafa"
      }}
    >
      {/* Sidebar */}
      <Collapse in={sidebarOpen} orientation="horizontal" timeout={400}>
        <Box
          sx={{
            width: { xs: "100%", md: sidebarWidth },
            minWidth: { md: 400 },
            maxWidth: { md: 600 },
            height: { xs: "auto", md: "100%" },
            display: "flex",
            flexDirection: "column",
            borderRight: { md: "1px solid rgba(0,0,0,0.1)" },
            borderBottom: { xs: "1px solid rgba(0,0,0,0.1)", md: "none" },
            boxShadow: "4px 0 12px rgba(0,0,0,0.08)",
            backgroundColor: "white",
            position: "relative",
            zIndex: 10
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              px: 1,
              py: 0.5,
              borderBottom: "1px solid rgba(0,0,0,0.06)",
              backgroundColor: "white"
            }}
          >
            <IconButton size="small" color="primary" onClick={handleBack}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, ml: 1, flex: 1 }}
            >
              All Tools
            </Typography>
            <IconButton
              size="small"
              onClick={() => setSidebarOpen(false)}
              sx={{ color: "red" }}
            >
              ✖
            </IconButton>
          </Box>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              minHeight: 36,
              borderBottom: "1px solid rgba(0,0,0,0.06)",
              "& .MuiTab-root": {
                minHeight: 36,
                textTransform: "none",
                fontSize: { xs: "0.7rem", md: "0.9rem" },
                fontWeight: 600,
                color: "#64748b",
                px: 1.5,
                "&.Mui-selected": { color: "#1976d2" }
              },
              "& .MuiTabs-indicator": {
                height: 2,
                background: "linear-gradient(90deg, #667eea, #764ba2)"
              }
            }}
          >
            <Tab label="🗺️ Boundaries" />
            <Tab label="📏 Distance" />
            <Tab label="🔷 Polygon" />
            <Tab label="🏗️ Infra" />
            <Tab label="⛰️ Elevation" />
          </Tabs>

          <Box
            sx={{
              flex: 1,
              p: { xs: 1, md: 1.5 },
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none"
              }
            }}
          >
            <Fade in={true} timeout={400} key={activeTab}>
              <Box>{renderTabContent()}</Box>
            </Fade>
          </Box>

          {/* Resizer */}
          <Box
            onMouseDown={startResizing}
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 0,
              right: 0,
              width: 6,
              height: "100%",
              cursor: "col-resize",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" }
            }}
          />
        </Box>
      </Collapse>

      {/* Map Area */}
      <Box sx={{ flex: 1, position: "relative" }}>
        {!sidebarOpen && (
          <Fab
            color="primary"
            size="medium"
            onClick={() => setSidebarOpen(true)}
            sx={{
              position: "absolute",
              top: 9,
              left: 190,
              zIndex: 20,
              boxShadow: "0px 4px 12px rgba(0,0,0,0.2)"
            }}
          >
            <MenuIcon />
          </Fab>
        )}

        {/* Just a Box (TextField with no search logic) */}
        <TextField
          placeholder="Enter text..."
          variant="outlined"
          size="small"
          sx={{
            position: "absolute",
            top: 10,
            right: { xs: 16, md: 60 },
            zIndex: 20,
            width: { xs: "70%", sm: "260px", md: "320px" },
            bgcolor: "white",
            borderRadius: "999px",
            "& .MuiOutlinedInput-root": { borderRadius: "999px", px: 1 }
          }}
        />

        {/* Map Container */}
        <Paper
          sx={{
            height: "100%",
            width: "100%",
            borderRadius: 0,
            overflow: "hidden",
            position: "relative"
          }}
        >
          {!loaded && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255,255,255,0.9)",
                zIndex: 10
              }}
            >
              Loading Google Maps...
            </Box>
          )}
          <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
        </Paper>

        {error && <Typography color="error">{error}</Typography>}
      </Box>
    </Box>
  );
}
