import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Drawer,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Button,
  Switch,
  FormControlLabel,
  Chip,
  Card,
  CardContent,
  Badge,
  IconButton,
  Tooltip,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ButtonGroup,
  Grid,
  InputAdornment,
  Fade,
  Slide,
  Collapse,
  Fab,
  Grow,
  Autocomplete,
  ListItemAvatar,
  Avatar,
  Backdrop,
} from "@mui/material";
import {
  PanTool,
  CropFree,
  Timeline,
  Straighten,
  Business,
  TrendingUp,
  Place,
  Layers,
  Map as MapIcon,
  Satellite,
  Terrain,
  LayersClear,
  Bookmark,
  Settings,
  Fullscreen,
  ZoomIn,
  ZoomOut,
  CenterFocusStrong,
  MyLocation,
  PlayArrow,
  Stop,
  Crop,
  Clear,
  Save,
  History,
  ExpandMore,
  Visibility,
  Upload,
  Download,
  BugReport,
  Code,
  LocationOn,
  Close,
  Search,
  ChevronLeft,
  ChevronRight,
  Public,
  BorderAll,
  Menu,
  MoreVert,
  Brightness4,
  Brightness7,
  Undo,
  Redo,
} from "@mui/icons-material";

// Import our custom hooks and components
import {
  useDebugLogs,
  useMapControls,
  useRegionControl,
  useResponsiveDesign,
} from "../hooks/gis";
import {
  DebugLogsOverlay,
  RegionIndicator,
  ResponsiveNavbar,
} from "./gis";

// Import existing components
import WorkingMeasurementMap from "./WorkingMeasurementMap";
import MapSearchBox from "./MapSearchBox";
import ProfileMenu from "./2.NavbarPage/2.4 ProfileMenu";

const ModernGISProfessionalDashboard = () => {
  const theme = useTheme();
  
  // Initialize all our custom hooks
  const { logs, addLog, clearLogs, logsVisible, toggleLogsVisibility, exportLogs } = useDebugLogs();
  
  const workingMapRef = useRef(null);
  
  const {
    mapZoom,
    streetViewOpen,
    liveCoordinates,
    handleZoomIn,
    handleZoomOut,
    handleMyLocation,
    handleCenterIndia,
    handleStreetView,
    handleFullscreen,
    setZoomLevel,
    panToLocation,
    setLiveCoordinates,
    getCurrentBounds,
    getMapScale,
    setMapZoom,
  } = useMapControls(workingMapRef, addLog);

  const {
    currentUser,
    accessibleRegions,
    assignedRegionNames,
    activeRegion,
    isOutsideRegion,
    hasPermission,
    FEATURE_PERMISSIONS,
    isWithinAssignedRegion,
    enforceRegionRestriction,
    highlightAssignedRegions,
    focusOnRegion,
    REGION_BOUNDARIES,
  } = useRegionControl(workingMapRef, addLog);

  const {
    isMobile,
    isTablet,
    isDesktop,
    sidebarOpen,
    sidebarPinned,
    mapContainerStyle,
    sidebarContainerStyle,
    toggleSidebar,
    toggleSidebarPin,
    closeSidebarOverlay,
    getSpacing,
    getFontSizes,
    getOverlayPositions,
  } = useResponsiveDesign(addLog);

  // Original dashboard state (keeping essential functionality)
  const [activeDrawingTool, setActiveDrawingTool] = useState("pan");
  const [activeLayers, setActiveLayers] = useState({
    boundaries: true,
    roads: false,
    buildings: false,
    terrain: false,
    infrastructure: true,
  });
  const [selectedBaseMap, setSelectedBaseMap] = useState("satellite");
  const [bookmarks, setBookmarks] = useState([
    { id: 1, name: "Delhi Metro Area", coords: { lat: 28.6139, lng: 77.209 } },
    { id: 2, name: "Mumbai Central", coords: { lat: 19.076, lng: 72.8777 } },
    { id: 3, name: "Bangalore IT Hub", coords: { lat: 12.9716, lng: 77.5946 } },
  ]);

  // Enhanced UI state
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [showIndiaBoundary, setShowIndiaBoundary] = useState(false);

  // State for actual WorkingMeasurementMap functionality
  const [isDrawing, setIsDrawing] = useState(false);
  const [isPolygonDrawing, setIsPolygonDrawing] = useState(false);
  const [showElevation, setShowElevation] = useState(false);
  const [elevationMarkers, setElevationMarkers] = useState([]);
  const [showElevationChart, setShowElevationChart] = useState(false);
  const [elevationData, setElevationData] = useState([]);
  const [showInfrastructure, setShowInfrastructure] = useState(false);
  const [points, setPoints] = useState([]);
  const [polygonPoints, setPolygonPoints] = useState([]);
  const [loaded, setLoaded] = useState(true);

  // Additional states for functionality
  const [totalDistance, setTotalDistance] = useState(0);
  const [polygonArea, setPolygonArea] = useState(0);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [polygonSaveDialogOpen, setPolygonSaveDialogOpen] = useState(false);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
  const [measurementName, setMeasurementName] = useState("");
  const [polygonName, setPolygonName] = useState("");

  // Mouse coordinates and hover state
  const [mouseCoordinates, setMouseCoordinates] = useState(null);
  const [hoverCoordinates, setHoverCoordinates] = useState(null);

  // Units and export state
  const [selectedUnit, setSelectedUnit] = useState("metric");

  // User profile state
  const [user] = useState({
    username: currentUser?.name || "GIS Professional",
    email: currentUser?.email || "professional@gis.com",
    role: currentUser?.role || "Regional Manager"
  });
  const [loginTime] = useState(new Date().toISOString());

  // Saved data states
  const [savedMeasurements, setSavedMeasurements] = useState([]);
  const [savedPolygons, setSavedPolygons] = useState([]);
  const [savedElevations, setSavedElevations] = useState([]);
  const [showSavedDataDialog, setShowSavedDataDialog] = useState(false);
  const [selectedDataType, setSelectedDataType] = useState("all");
  const [selectedDataLibraryType, setSelectedDataLibraryType] = useState("both");
  
  // Elevation functionality states
  const [elevationMode, setElevationMode] = useState(false);
  const [elevationClickCount, setElevationClickCount] = useState(0);
  const [elevationPoints, setElevationPoints] = useState([]);

  // Search functionality states
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchMarkers, setSearchMarkers] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const searchTimeout = useRef(null);

  // Initialize component
  useEffect(() => {
    addLog("🚀 Modern GIS Professional Dashboard initialized");
    addLog(`👤 User: ${currentUser.name} (${currentUser.role})`);
    addLog(`🗺️ Assigned regions: ${assignedRegionNames}`);
    
    // Auto-highlight regions after map loads
    setTimeout(() => {
      if (accessibleRegions.length > 0) {
        highlightAssignedRegions();
      }
    }, 2000);
  }, []);

  // Search functionality functions
  const searchPlaces = async (searchQuery) => {
    if (!searchQuery || searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsSearching(true);
    addLog(`🔍 Searching for: ${searchQuery}`);

    try {
      // Using Text Search (New) API
      const response = await fetch(
        `https://places.googleapis.com/v1/places:searchText`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": "AIzaSyAT5j5Zy8q4XSHLi1arcpkce8CNvbljbUQ",
            "X-Goog-FieldMask":
              "places.displayName,places.formattedAddress,places.location,places.id,places.types"
          },
          body: JSON.stringify({
            textQuery: `${searchQuery} India`,
            regionCode: "IN",
            maxResultCount: 8
          })
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.places && data.places.length > 0) {
        const formattedSuggestions = data.places.map((place) => ({
          id: place.id,
          displayName: place.displayName?.text || "Unknown Place",
          formattedAddress: place.formattedAddress || "",
          location: place.location,
          types: place.types || []
        }));

        setSuggestions(formattedSuggestions);
        addLog(`🎯 Found ${formattedSuggestions.length} places`);
      } else {
        setSuggestions([]);
        addLog(`⚠️ No places found for: ${searchQuery}`);
        fallbackToGeocoding(searchQuery);
      }
    } catch (error) {
      console.error("Places API Error:", error);
      addLog(`❌ Search error: ${error.message}`);
      fallbackToGeocoding(searchQuery);
    }

    setIsSearching(false);
  };

  const fallbackToGeocoding = (searchQuery) => {
    if (!window.google?.maps?.Geocoder || !workingMapRef.current?.map) return;

    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode(
      {
        address: `${searchQuery}, India`,
        componentRestrictions: { country: "IN" }
      },
      (results, status) => {
        if (status === "OK" && results && results.length > 0) {
          const formattedSuggestions = results
            .slice(0, 5)
            .map((result, index) => ({
              id: result.place_id || `geocode_${index}`,
              displayName:
                result.address_components[0]?.long_name ||
                result.formatted_address.split(",")[0],
              formattedAddress: result.formatted_address,
              location: {
                latitude: result.geometry.location.lat(),
                longitude: result.geometry.location.lng()
              },
              types: result.types || [],
              isGeocoded: true
            }));

          setSuggestions(formattedSuggestions);
          addLog(`🎯 Geocoding found ${formattedSuggestions.length} places`);
        }
      }
    );
  };

  const handleSelectPlace = (suggestion) => {
    if (!suggestion?.location || !workingMapRef.current?.map) return;

    const lat = suggestion.location.latitude;
    const lng = suggestion.location.longitude;
    
    // Check region restrictions
    if (!enforceRegionRestriction("Search and Navigate", lat, lng)) {
      return; // Action blocked by region control
    }

    panToLocation(lat, lng, 15);
    setSearchValue(suggestion.displayName);
    setSuggestions([]);

    addLog(`📍 Selected: ${suggestion.displayName} at ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  };

  const handleSearchInputChange = (event, newValue, reason) => {
    if (reason === 'input') {
      setSearchValue(newValue);
      
      // Clear previous timeout
      if (searchTimeout.current) {
        clearTimeout(searchTimeout.current);
      }
      
      // Debounce search requests
      searchTimeout.current = setTimeout(() => {
        searchPlaces(newValue);
      }, 300);
    }
  };

  // Base maps configuration
  const baseMaps = [
    {
      id: "satellite",
      name: "SATELLITE",
      description: "HIGH RESOLUTION SATELLITE IMAGERY",
      icon: "🛰️",
    },
    {
      id: "street",
      name: "STREET MAP",
      description: "DETAILED STREET AND ROAD NETWORK",
      icon: "🗺️",
    },
    {
      id: "terrain",
      name: "TERRAIN",
      description: "TOPOGRAPHIC AND ELEVATION DATA",
      icon: "🏔️",
    },
  ];

  // Layer management
  const handleLayerToggle = (layerName) => {
    const newValue = !activeLayers[layerName];
    setActiveLayers((prev) => ({
      ...prev,
      [layerName]: newValue,
    }));

    // Pass layer changes to WorkingMeasurementMap
    if (workingMapRef.current && workingMapRef.current.toggleLayer) {
      workingMapRef.current.toggleLayer(layerName, newValue);
    }

    addLog(`🌍 Layer ${layerName} toggled to: ${newValue}`);
  };

  const activeLayersCount = Object.values(activeLayers).filter(Boolean).length;

  // Drawing tool handlers with region restrictions
  const handleStartDrawing = () => {
    if (!hasPermission(FEATURE_PERMISSIONS.MEASURE_DISTANCE)) {
      addLog('❌ Distance measurement not permitted');
      return;
    }

    const center = workingMapRef.current?.map?.getCenter();
    if (center && !enforceRegionRestriction("Distance Measurement", center.lat(), center.lng())) {
      return;
    }

    if (workingMapRef.current && workingMapRef.current.startDrawing) {
      setIsDrawing(true);
      setIsPolygonDrawing(false);
      workingMapRef.current.startDrawing();
      addLog("📏 Started distance measurement");
    }
  };

  const handleStopDrawing = () => {
    if (workingMapRef.current && workingMapRef.current.stopDrawing) {
      setIsDrawing(false);
      workingMapRef.current.stopDrawing();
      addLog("⏹️ Stopped distance measurement");
    }
  };

  const handleStartPolygonDrawing = () => {
    if (!hasPermission(FEATURE_PERMISSIONS.MEASURE_AREA)) {
      addLog('❌ Area measurement not permitted');
      return;
    }

    const center = workingMapRef.current?.map?.getCenter();
    if (center && !enforceRegionRestriction("Area Measurement", center.lat(), center.lng())) {
      return;
    }

    if (workingMapRef.current && workingMapRef.current.startPolygonDrawing) {
      setIsPolygonDrawing(true);
      setIsDrawing(false);
      workingMapRef.current.startPolygonDrawing();
      addLog("📐 Started area measurement");
    }
  };

  const handleStopPolygonDrawing = () => {
    if (workingMapRef.current && workingMapRef.current.stopPolygonDrawing) {
      setIsPolygonDrawing(false);
      workingMapRef.current.stopPolygonDrawing();
      addLog("⏹️ Stopped area measurement");
    }
  };

  const handleClearAll = () => {
    if (workingMapRef.current && workingMapRef.current.clearAll) {
      workingMapRef.current.clearAll();
      setPoints([]);
      setPolygonPoints([]);
      setIsDrawing(false);
      setIsPolygonDrawing(false);
      setTotalDistance(0);
      setPolygonArea(0);
      // Also clear elevation state
      setShowElevation(false);
      setElevationMarkers([]);
      setShowElevationChart(false);
      setElevationData([]);
      setElevationMode(false);
      addLog("✂️ Cleared all measurements, polygons, and elevation data");
    }
  };

  const handleShowElevation = () => {
    if (!hasPermission(FEATURE_PERMISSIONS.VIEW_MAP)) {
      addLog('❌ Elevation data not permitted');
      return;
    }

    const newValue = !elevationMode;
    
    if (newValue) {
      setElevationPoints([]);
      setElevationClickCount(0);
      setElevationMarkers([]);
      setShowElevationChart(false);
      setElevationData([]);
      setElevationMode(true);
      setShowElevation(true);
      setRightSidebarOpen(true);
      addLog("📊 Started elevation analysis mode");
    } else {
      setElevationMode(false);
      setShowElevation(false);
      addLog("📊 Stopped elevation analysis mode");
    }
  };

  // Format helper functions
  const formatDistance = (meters) => {
    if (selectedUnit === "imperial") {
      const miles = meters * 0.000621371;
      return miles >= 1
        ? `${miles.toFixed(2)} mi`
        : `${(meters * 3.28084).toFixed(0)} ft`;
    } else {
      return meters >= 1000
        ? `${(meters / 1000).toFixed(2)} km`
        : `${meters.toFixed(0)} m`;
    }
  };

  const formatArea = (squareMeters) => {
    if (selectedUnit === "imperial") {
      const squareMiles = squareMeters * 0.000000386102;
      return squareMiles >= 1
        ? `${squareMiles.toFixed(2)} mi²`
        : `${(squareMeters * 10.7639).toFixed(0)} ft²`;
    } else {
      return squareMeters >= 1000000
        ? `${(squareMeters / 1000000).toFixed(2)} km²`
        : `${squareMeters.toFixed(0)} m²`;
    }
  };

  // Logout handler
  const handleLogout = () => {
    addLog('🚪 Logging out...');
    // Add logout logic here
    window.location.href = '/login';
  };

  // Responsive drawer width
  const drawerWidth = isMobile ? 280 : isTablet ? 300 : 320;

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Responsive Navigation Bar */}
      <ResponsiveNavbar
        isMobile={isMobile}
        sidebarOpen={sidebarOpen}
        sidebarPinned={sidebarPinned}
        onToggleSidebar={toggleSidebar}
        onToggleSidebarPin={toggleSidebarPin}
        currentUser={currentUser}
        assignedRegionNames={assignedRegionNames}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onFullscreen={handleFullscreen}
        isFullscreen={false}
        onSettings={() => addLog('⚙️ Settings clicked')}
        onProfile={() => addLog('👤 Profile clicked')}
        title="GIS Professional Dashboard"
        subtitle={`${accessibleRegions.length} regions assigned`}
      />

      {/* Left Sidebar */}
      <Drawer
        variant={isMobile ? "temporary" : sidebarPinned ? "permanent" : "temporary"}
        open={sidebarOpen}
        onClose={closeSidebarOverlay}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          ...sidebarContainerStyle,
          "& .MuiDrawer-paper": {
            ...sidebarContainerStyle,
            mt: { xs: 6, sm: 8 }, // Account for navbar height
            height: { xs: "calc(100vh - 48px)", sm: "calc(100vh - 64px)" },
            overflow: "auto",
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          },
          "& .MuiBackdrop-root": {
            transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          },
        }}
      >
        {/* Sidebar Content */}
        <Box sx={{ p: 2, height: "100%" }}>
          {/* Quick Actions Bar */}
          <Paper elevation={1} sx={{ p: 1.5, mb: 2, borderRadius: 2, background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)' }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <IconButton
                size="small"
                onClick={() => setDarkMode(!darkMode)}
                sx={{
                  backgroundColor: darkMode ? '#333' : '#fff',
                  color: darkMode ? '#fff' : '#333',
                  border: '1px solid',
                  borderColor: darkMode ? '#555' : '#ddd',
                  '&:hover': {
                    backgroundColor: darkMode ? '#444' : '#f5f5f5',
                  },
                }}
              >
                {darkMode ? <Brightness7 fontSize="small" /> : <Brightness4 fontSize="small" />}
              </IconButton>
              <Typography variant="caption" sx={{ flexGrow: 1, color: 'text.secondary' }}>
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </Typography>
              <IconButton size="small" onClick={handleFullscreen}>
                <Fullscreen fontSize="small" />
              </IconButton>
            </Stack>
          </Paper>
          
          {/* Search Section */}
          <Paper elevation={2} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 1, fontWeight: 600, color: "primary.main" }}
            >
              🔍 SEARCH LOCATION
            </Typography>
            <MapSearchBox
              searchValue={searchValue}
              suggestions={suggestions}
              onSearchChange={handleSearchInputChange}
              onSelectPlace={handleSelectPlace}
              isSearching={isSearching}
            />
          </Paper>

          {/* Drawing Tools */}
          <Paper elevation={2} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 600, color: "primary.main" }}
            >
              🛠️ MEASUREMENT TOOLS
            </Typography>

            <Stack spacing={1}>
              <Button
                variant={isDrawing ? "contained" : "outlined"}
                startIcon={<Straighten />}
                onClick={isDrawing ? handleStopDrawing : handleStartDrawing}
                disabled={isOutsideRegion && !hasPermission(FEATURE_PERMISSIONS.ADMIN_FUNCTIONS)}
                fullWidth
                size="small"
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  opacity: isOutsideRegion ? 0.6 : 1,
                }}
              >
                {isDrawing ? "Stop Distance" : "Measure Distance"}
              </Button>

              <Button
                variant={isPolygonDrawing ? "contained" : "outlined"}
                startIcon={<CropFree />}
                onClick={isPolygonDrawing ? handleStopPolygonDrawing : handleStartPolygonDrawing}
                disabled={isOutsideRegion && !hasPermission(FEATURE_PERMISSIONS.ADMIN_FUNCTIONS)}
                fullWidth
                size="small"
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  opacity: isOutsideRegion ? 0.6 : 1,
                }}
              >
                {isPolygonDrawing ? "Stop Area" : "Measure Area"}
              </Button>

              <Button
                variant={elevationMode ? "contained" : "outlined"}
                startIcon={<TrendingUp />}
                onClick={handleShowElevation}
                disabled={isOutsideRegion && !hasPermission(FEATURE_PERMISSIONS.ADMIN_FUNCTIONS)}
                fullWidth
                size="small"
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  opacity: isOutsideRegion ? 0.6 : 1,
                }}
              >
                {elevationMode ? "Stop Elevation" : "Check Elevation"}
              </Button>

              <Button
                variant="outlined"
                startIcon={<Clear />}
                onClick={handleClearAll}
                color="error"
                fullWidth
                size="small"
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                Clear All
              </Button>
            </Stack>
          </Paper>

          {/* Map Controls */}
          <Paper elevation={2} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 600, color: "primary.main" }}
            >
              🗺️ MAP CONTROLS
            </Typography>

            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  startIcon={<ZoomIn />}
                  onClick={handleZoomIn}
                  fullWidth
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  Zoom In
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  startIcon={<ZoomOut />}
                  onClick={handleZoomOut}
                  fullWidth
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  Zoom Out
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  startIcon={<MyLocation />}
                  onClick={handleMyLocation}
                  fullWidth
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  My Location
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  startIcon={<Public />}
                  onClick={handleCenterIndia}
                  fullWidth
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  Center India
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant={streetViewOpen ? "contained" : "outlined"}
                  startIcon={<Visibility />}
                  onClick={handleStreetView}
                  fullWidth
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  {streetViewOpen ? "Close Street View" : "Street View"}
                </Button>
              </Grid>
            </Grid>
          </Paper>

          {/* Layer Controls */}
          <Paper elevation={2} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 600, color: "primary.main" }}
            >
              🌍 MAP LAYERS
              <Chip
                label={activeLayersCount}
                size="small"
                sx={{ ml: 1, minWidth: 30 }}
              />
            </Typography>

            <Stack spacing={1}>
              {Object.entries(activeLayers).map(([layerName, isActive]) => (
                <FormControlLabel
                  key={layerName}
                  control={
                    <Switch
                      checked={isActive}
                      onChange={() => handleLayerToggle(layerName)}
                      size="small"
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
                      {layerName.replace(/([A-Z])/g, " $1")}
                    </Typography>
                  }
                />
              ))}
            </Stack>
          </Paper>

          {/* Bookmarks */}
          <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 600, color: "primary.main" }}
            >
              📍 BOOKMARKS
            </Typography>

            <List dense>
              {bookmarks.map((bookmark) => (
                <ListItem key={bookmark.id} disablePadding>
                  <ListItemButton
                    onClick={() => {
                      panToLocation(bookmark.coords.lat, bookmark.coords.lng, 12);
                      addLog(`📍 Navigated to ${bookmark.name}`);
                    }}
                    sx={{ borderRadius: 1, mb: 0.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <LocationOn color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={bookmark.name}
                      secondary={`${bookmark.coords.lat.toFixed(2)}, ${bookmark.coords.lng.toFixed(2)}`}
                      primaryTypographyProps={{ fontSize: "0.875rem" }}
                      secondaryTypographyProps={{ fontSize: "0.75rem" }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          ...mapContainerStyle,
          mt: { xs: 6, sm: 8 }, // Account for navbar
          position: "relative",
          minWidth: isMobile ? '100vw' : '800px', // Prevent shrinking
          minHeight: '600px', // Ensure minimum height
          flex: '1 1 auto', // Allow growth but prevent shrinking
        }}
      >
        {/* Map Component */}
        <WorkingMeasurementMap
          ref={workingMapRef}
          onPointsChange={setPoints}
          onPolygonPointsChange={setPolygonPoints}
          onTotalDistanceChange={setTotalDistance}
          onPolygonAreaChange={setPolygonArea}
          onLoaded={setLoaded}
          onMapZoomChange={setMapZoom}
          onLiveCoordinatesChange={setLiveCoordinates}
          onMouseCoordinatesChange={setMouseCoordinates}
          onHoverCoordinatesChange={setHoverCoordinates}
          selectedUnit={selectedUnit}
          activeLayers={activeLayers}
          selectedBaseMap={selectedBaseMap}
          showIndiaBoundary={showIndiaBoundary}
          elevationMode={elevationMode}
          onElevationDataChange={setElevationData}
          onElevationMarkersChange={setElevationMarkers}
          onElevationPointsChange={setElevationPoints}
          onElevationClickCountChange={setElevationClickCount}
          onAddLog={addLog}
        />

        {/* Overlay Components */}
        
        {/* Debug Logs Overlay */}
        <DebugLogsOverlay
          logs={logs}
          visible={logsVisible}
          onClear={clearLogs}
          onExport={exportLogs}
          onToggleVisibility={toggleLogsVisibility}
          position="bottomLeft"
          maxHeight={isMobile ? 200 : 300}
          maxWidth={isMobile ? 300 : 400}
        />

        {/* Region Indicator */}
        <RegionIndicator
          currentUser={currentUser}
          assignedRegionNames={assignedRegionNames}
          activeRegion={activeRegion}
          isOutsideRegion={isOutsideRegion}
          accessibleRegions={accessibleRegions}
          onFocusRegion={focusOnRegion}
          position="topRight"
          REGION_BOUNDARIES={REGION_BOUNDARIES}
        />

        {/* Measurement Display Overlays */}
        {totalDistance > 0 && (
          <Paper
            elevation={4}
            sx={{
              position: "absolute",
              top: 100,
              left: 16,
              p: 2,
              minWidth: 200,
              zIndex: 1000,
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
              📏 Distance
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {formatDistance(totalDistance)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {points.length} points measured
            </Typography>
          </Paper>
        )}

        {polygonArea > 0 && (
          <Paper
            elevation={4}
            sx={{
              position: "absolute",
              top: 100,
              left: 16,
              p: 2,
              minWidth: 200,
              zIndex: 1000,
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main" }}>
              📐 Area
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {formatArea(polygonArea)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {polygonPoints.length} vertices
            </Typography>
          </Paper>
        )}

        {/* Live Coordinates */}
        <Paper
          elevation={4}
          sx={{
            position: "absolute",
            bottom: 16,
            right: 16,
            p: 1.5,
            minWidth: 250,
            zIndex: 1000,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            📍 Live Coordinates
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
            Lat: {liveCoordinates.lat.toFixed(6)}
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
            Lng: {liveCoordinates.lng.toFixed(6)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Zoom: {mapZoom} | Scale: {getMapScale(mapZoom, selectedUnit)}
          </Typography>
        </Paper>

        {/* Mobile Backdrop */}
        {isMobile && sidebarOpen && (
          <Backdrop
            sx={{ zIndex: 1250 }}
            open={sidebarOpen}
            onClick={closeSidebarOverlay}
          />
        )}
      </Box>
    </Box>
  );
};

export default ModernGISProfessionalDashboard;
