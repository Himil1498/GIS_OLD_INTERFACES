/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [indiaPolygons, setIndiaPolygons] = useState([]);
  const [statePolygons, setStatePolygons] = useState([]);
  const [districtPolygons, setDistrictPolygons] = useState([]);
  const [subdistrictPolygons, setSubdistrictPolygons] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [districtHighlight, setDistrictHighlight] = useState([]);
  const [subdistrictHighlight, setSubdistrictHighlight] = useState([]);

  const [boundaryVisible, setBoundaryVisible] = useState(false);
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [districts, setDistricts] = useState([]);
  const [subdistricts, setSubdistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedSubdistrict, setSelectedSubdistrict] = useState("");

  const [markers, setMarkers] = useState([]);
  const [addingUser, setAddingUser] = useState(false);
  const [newUserPosition, setNewUserPosition] = useState(null);
  const [newUserData, setNewUserData] = useState({ name: "", email: "" });
  const [dialogOpen, setDialogOpen] = useState(false);

  const COLORS = {
    STATE: "#3cba54",
    DISTRICT: "#4287f5",
    SUBDISTRICT: "#f4c20d"
  };

  const convertCoords = (coords) => {
    if (coords[0][0].length === 2 && typeof coords[0][0][0] === "number")
      return [coords[0].map((c) => ({ lat: c[1], lng: c[0] }))];
    return coords.map((poly) => poly[0].map((c) => ({ lat: c[1], lng: c[0] })));
  };

  const smoothFitBounds = (bounds) => {
    map && map.fitBounds(bounds, 50);
  };

  const resetToIndiaView = () => {
    map && map.setCenter({ lat: 22.5, lng: 78.9 });
    map && map.setZoom(5);
  };

  const clearAllBoundaries = () => {
    indiaPolygons.forEach((p) => p.setMap(null));
    statePolygons.forEach((p) => p.setMap(null));
    districtPolygons.forEach(({ poly }) => poly.setMap(null));
    subdistrictPolygons.forEach(({ poly }) => poly.setMap(null));
    setStatePolygons([]);
    setDistrictPolygons([]);
    setSubdistrictPolygons([]);
    setDistrictHighlight([]);
    setSubdistrictHighlight([]);
    setSelectedState("");
    setSelectedDistrict("");
    setSelectedSubdistrict("");
    setDistricts([]);
    setSubdistricts([]);
    setBoundaryVisible(false);
    resetToIndiaView();
  };

  const createUserMarker = (user, index) => {
    const marker = new window.google.maps.Marker({
      position: { lat: user.lat, lng: user.lng },
      map: map,
      title: user.name,
      label: {
        text: user.name,
        color: "red",
        fontSize: "12px",
        fontWeight: "bold"
      },
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png" // keep Google style
      }
    });

    const infoWindow = new window.google.maps.InfoWindow({
      content: `
    <div style="
      min-width:200px; 
      padding:10px; 
      border-radius:8px; 
      box-shadow: 0 2px 12px rgba(0,0,0,0.3); 
      font-family: Arial, sans-serif;
      background: #ffffff;
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong style="font-size:16px; color:#333;">${user.name}</strong>
        <button id="closeBtn${index}" style="
          background:#f44336; 
          border:none; 
          color:white; 
          padding:4px 8px; 
          border-radius:4px;
          cursor:pointer;
        ">X</button>
      </div>
      <div style="margin-bottom:4px; color:#555; font-size:14px;">Email: ${
        user.email || "No email"
      }</div>
      <div style="margin-bottom:4px; color:#555; font-size:14px;">Mobile: ${
        user.mobile || "N/A"
      }</div>
      <div style="margin-bottom:8px; color:#555; font-size:14px;">Location: ${
        user.location || "N/A"
      }</div>
      <div style="display:flex; justify-content:space-between;">
        <button id="editBtn${index}" style="
          flex:1;
          margin-right:4px;
          background:#1976d2; 
          border:none; 
          color:white; 
          padding:6px 0; 
          border-radius:4px;
          cursor:pointer;
        ">Edit</button>
        <button id="deleteBtn${index}" style="
          flex:1;
          margin-left:4px;
          background:#e67e22; 
          border:none; 
          color:white; 
          padding:6px 0; 
          border-radius:4px;
          cursor:pointer;
        ">Delete</button>
      </div>
    </div>
  `
    });

    marker.addListener("click", () => {
      infoWindow.open(map, marker);

      window.google.maps.event.addListenerOnce(infoWindow, "domready", () => {
        // Close Button
        document
          .getElementById(`closeBtn${index}`)
          ?.addEventListener("click", () => infoWindow.close());

        // Edit Button
        document
          .getElementById(`editBtn${index}`)
          ?.addEventListener("click", () => {
            infoWindow.close();
            setNewUserData({ name: user.name, email: user.email });
            setNewUserPosition(marker.getPosition());
            setDialogOpen(true);
          });

        // Delete Button
        document
          .getElementById(`deleteBtn${index}`)
          ?.addEventListener("click", () => {
            infoWindow.close();
            marker.setMap(null);

            const storedUsers = JSON.parse(
              localStorage.getItem("users") || "[]"
            );
            const updatedUsers = storedUsers.filter(
              (u) =>
                u.lat !== user.lat || u.lng !== user.lng || u.name !== user.name
            );
            localStorage.setItem("users", JSON.stringify(updatedUsers));

            setMarkers((prev) => prev.filter((m) => m !== marker));
          });
      });
    });

    return marker;
  };

  useEffect(() => {
    if (!mapRef.current || map) return;

    const initMap = new window.google.maps.Map(mapRef.current, {
      center: { lat: 22.5, lng: 78.9 },
      zoom: 5,
      mapTypeId: window.google.maps.MapTypeId.HYBRID
    });

    setMap(initMap);

    // Load states
    fetch("/india.json")
      .then((res) => res.json())
      .then((data) => {
        const stateNames = data.features
          .map((f) => f.properties.st_nm)
          .sort((a, b) => a.localeCompare(b));
        setStates(stateNames);

        const polys = [];
        data.features.forEach((f) => {
          const pathsArray = convertCoords(f.geometry.coordinates);
          pathsArray.forEach((paths) => {
            const poly = new window.google.maps.Polygon({
              paths,
              strokeColor: "teal",
              strokeOpacity: 0.8,
              strokeWeight: 2,
              fillColor: "teal",
              fillOpacity: 0.1,
              map: null
            });
            polys.push(poly);
          });
        });
        setIndiaPolygons(polys);
      });

    // Load users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const loadedMarkers = storedUsers.map((user) => createUserMarker(user));
    setMarkers(loadedMarkers);
  }, [mapRef, map]);

  // Map click to add user
  useEffect(() => {
    if (!map) return;
    const handleClick = (e) => {
      if (!addingUser) return;
      setNewUserPosition(e.latLng);
      setDialogOpen(true);
    };
    map.addListener("click", handleClick);
    return () => window.google.maps.event.clearListeners(map, "click");
  }, [map, addingUser]);

  const [errors, setErrors] = useState({}); // add this in your state

  const validateUser = () => {
    const errs = {};
    if (!newUserData.name.trim()) errs.name = "Name is required";

    if (newUserData.email && !/^\S+@\S+\.\S+$/.test(newUserData.email))
      errs.email = "Invalid email";

    if (newUserData.mobile && !/^\d{10}$/.test(newUserData.mobile.trim()))
      errs.mobile = "Mobile must be 10 digits";

    if (newUserData.location && newUserData.location.length > 100)
      errs.location = "Location max 100 characters";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const saveUser = () => {
    if (!validateUser()) return; // stop saving if invalid

    if (!newUserPosition || !newUserData.name) return;

    const user = {
      ...newUserData,
      lat: newUserPosition.lat(),
      lng: newUserPosition.lng()
    };

    const marker = createUserMarker(user);

    setMarkers((prev) => [...prev, marker]);
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    storedUsers.push(user);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    setNewUserData({ name: "", email: "", mobile: "", location: "" });
    setNewUserPosition(null);
    setDialogOpen(false);
  };

  // Highlight polygons
  const highlightPolygon = (selected, polygons, setter) => {
    polygons.forEach(({ poly }) => poly.setMap(null));
    if (!selected) return;

    const match = polygons.filter((d) => d.name === selected);
    const highlightPolys = match.map((d) => {
      d.poly.setMap(map);
      d.poly.setOptions({ fillOpacity: 0.6, strokeWeight: 3 });
      return d.poly;
    });

    const bounds = new window.google.maps.LatLngBounds();
    highlightPolys.forEach((poly) =>
      poly.getPath().forEach((latlng) => bounds.extend(latlng))
    );
    smoothFitBounds(bounds);
    setter(highlightPolys);
  };

  // Handle district & subdistrict highlights
  useEffect(
    () =>
      highlightPolygon(
        selectedDistrict,
        districtPolygons,
        setDistrictHighlight
      ),
    [selectedDistrict]
  );
  useEffect(
    () =>
      highlightPolygon(
        selectedSubdistrict,
        subdistrictPolygons,
        setSubdistrictHighlight
      ),
    [selectedSubdistrict]
  );
  useEffect(() => {
    if (!map) return;

    // Load users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const loadedMarkers = storedUsers.map((user) => createUserMarker(user));
    setMarkers(loadedMarkers); // setMarkers ensures markers stay on map
  }, [map]);

  // Load districts & subdistricts when state changes
  useEffect(() => {
    if (!map) return;

    if (!selectedState) {
      setDistricts([]);
      setSubdistricts([]);
      setSelectedDistrict("");
      setSelectedSubdistrict("");
      statePolygons.forEach((p) => p.setMap(null));
      districtPolygons.forEach(({ poly }) => poly.setMap(null));
      subdistrictPolygons.forEach(({ poly }) => poly.setMap(null));
      return;
    }

    fetch("/india.json")
      .then((res) => res.json())
      .then((data) => {
        const feature = data.features.find(
          (f) => f.properties.st_nm === selectedState
        );
        if (!feature) return;

        statePolygons.forEach((p) => p.setMap(null));
        const pathsArray = convertCoords(feature.geometry.coordinates);
        const bounds = new window.google.maps.LatLngBounds();
        const polys = [];
        pathsArray.forEach((paths) => {
          const poly = new window.google.maps.Polygon({
            paths,
            strokeColor: COLORS.STATE,
            strokeWeight: 3,
            fillColor: COLORS.STATE,
            fillOpacity: 0.2,
            map
          });
          paths.forEach((p) => bounds.extend(p));
          polys.push(poly);
        });
        smoothFitBounds(bounds);
        setStatePolygons(polys);

        // Example: Only for Gujarat (add your logic for other states if needed)
        if (selectedState === "Gujarat") {
          fetch("/GUJARAT_DISTRICTS.geojson")
            .then((res) => res.json())
            .then((dData) => {
              const gujDistricts = dData.features.sort((a, b) =>
                (a.properties.dtname || a.properties.name).localeCompare(
                  a.properties.dtname || a.properties.name
                )
              );
              setDistricts(
                gujDistricts.map(
                  (d) => d.properties.dtname || d.properties.name || d.id
                )
              );

              const distPolys = [];
              gujDistricts.forEach((d) => {
                const pathsArray = convertCoords(d.geometry.coordinates);
                pathsArray.forEach((paths) => {
                  const poly = new window.google.maps.Polygon({
                    paths,
                    strokeColor: COLORS.DISTRICT,
                    strokeWeight: 2,
                    fillColor: COLORS.DISTRICT,
                    fillOpacity: 0.2,
                    map: null
                  });
                  distPolys.push({ name: d.properties.dtname, poly });
                });
              });
              setDistrictPolygons(distPolys);
            });

          fetch("/GUJARAT_SUBDISTRICTS.geojson")
            .then((res) => res.json())
            .then((subData) => {
              const sortedSub = subData.features.sort((a, b) =>
                a.properties.sdtname.localeCompare(b.properties.sdtname)
              );
              setSubdistricts(sortedSub.map((f) => f.properties.sdtname));

              const subPolys = [];
              sortedSub.forEach((f) => {
                const pathsArray = convertCoords(f.geometry.coordinates);
                pathsArray.forEach((paths) => {
                  const poly = new window.google.maps.Polygon({
                    paths,
                    strokeColor: COLORS.SUBDISTRICT,
                    strokeWeight: 1.5,
                    fillColor: COLORS.SUBDISTRICT,
                    fillOpacity: 0.2,
                    map: null
                  });
                  subPolys.push({ name: f.properties.sdtname, poly });
                });
              });
              setSubdistrictPolygons(subPolys);
            });
        }
      });
  }, [selectedState, map]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        p: 2,
        pt: "1vh",
        boxSizing: "border-box",
        position: "fixed",
        background: "linear-gradient(135deg, #f6f9fc, #e9effd)"
      }}
    >
      <Paper
        elevation={5}
        sx={{ display: "flex", width: "100%", borderRadius: 3, p: 3 }}
      >
        <Box sx={{ width: "300px", mr: 2 }}>
          <IconButton onClick={() => navigate("/dashboard")} sx={{ mb: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" gutterBottom>
            Controls
          </Typography>
          <Button
            variant="contained"
            color={addingUser ? "secondary" : "primary"}
            sx={{ mb: 1, width: "100%" }}
            onClick={() => setAddingUser(!addingUser)}
          >
            {addingUser ? "Cancel Add User" : "Click on The Map to Add User"}
          </Button>
          <Button
            variant="contained"
            color={boundaryVisible ? "error" : "success"}
            onClick={() => {
              indiaPolygons.forEach((p) =>
                p.setMap(boundaryVisible ? null : map)
              );
              setBoundaryVisible(!boundaryVisible);
            }}
            sx={{ mb: 1, width: "100%" }}
          >
            {boundaryVisible ? "Hide India Boundary" : "Show India Boundary"}
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={clearAllBoundaries}
            sx={{ mb: 2, width: "100%" }}
          >
            Close All Boundaries
          </Button>

          <FormControl fullWidth sx={{ mb: 1 }}>
            <InputLabel>State</InputLabel>
            <Select
              value={selectedState}
              label="State"
              onChange={(e) => setSelectedState(e.target.value)}
            >
              <MenuItem value="">
                <em>-- None --</em>
              </MenuItem>
              {states.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {districts.length > 0 && (
            <FormControl fullWidth sx={{ mb: 1 }}>
              <InputLabel>District</InputLabel>
              <Select
                value={selectedDistrict}
                label="District"
                onChange={(e) => setSelectedDistrict(e.target.value)}
              >
                <MenuItem value="">
                  <em>-- None --</em>
                </MenuItem>
                {districts.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {subdistricts.length > 0 && (
            <FormControl fullWidth sx={{ mb: 1 }}>
              <InputLabel>Subdistrict</InputLabel>
              <Select
                value={selectedSubdistrict}
                label="Subdistrict"
                onChange={(e) => setSelectedSubdistrict(e.target.value)}
              >
                <MenuItem value="">
                  <em>-- None --</em>
                </MenuItem>
                {subdistricts.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>

        <Box
          sx={{
            flex: 1,
            height: "80vh",
            borderRadius: 2,
            position: "relative"
          }}
        >
          <Box
            ref={mapRef}
            sx={{ width: "100%", height: "100%", borderRadius: 2 }}
          />
        </Box>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Name"
            fullWidth
            value={newUserData.name}
            onChange={(e) =>
              setNewUserData({ ...newUserData, name: e.target.value })
            }
            error={!!errors.name}
            helperText={errors.name}
          />

          <TextField
            margin="dense"
            label="Email"
            fullWidth
            value={newUserData.email}
            onChange={(e) =>
              setNewUserData({ ...newUserData, email: e.target.value })
            }
            error={!!errors.email}
            helperText={errors.email}
          />

          <TextField
            margin="dense"
            label="Mobile"
            fullWidth
            value={newUserData.mobile}
            onChange={(e) =>
              setNewUserData({ ...newUserData, mobile: e.target.value })
            }
            error={!!errors.mobile}
            helperText={errors.mobile}
          />

          <TextField
            margin="dense"
            label="Location Description"
            fullWidth
            value={newUserData.location}
            onChange={(e) =>
              setNewUserData({ ...newUserData, location: e.target.value })
            }
            error={!!errors.location}
            helperText={errors.location}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={saveUser}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
