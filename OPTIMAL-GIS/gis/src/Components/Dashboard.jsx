// /* eslint-disable no-unused-vars */
// import { useEffect, useState } from "react";
// import { Box, Typography, Paper, useTheme } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const theme = useTheme();
//   const navigate = useNavigate();

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         width:"100vw",
//         py: 8,
//         px: { xs: 2, sm: 4, md: 8 },
//         background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
//       }}
//     >
//       <Typography
//         variant="h3"
//         fontWeight="bold"
//         align="center"
//         gutterBottom
//         sx={{
//           background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
//           backgroundClip: "text",
//           textFillColor: "transparent",
//           mb: 6,
//         }}
//       >
//         Geospatial Dashboard
//       </Typography>

//       <Box
//         sx={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
//           gap: 4,
//         }}
//       >
//         {/* Distance Measurement */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)")}
//           onClick={() => navigate("/mapMeasurement")}
//         >
//           {cardHeader("📏", "#6a11cb", "Distance Measurement")}
//           {cardBody(
//             "Measure distances between multiple points with high accuracy. Great for planning routes and analyzing spatial relationships."
//           )}
//         </Paper>

//         {/* Drawing Polygon */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)")}
//           onClick={() => navigate("/polygonDrawing")}
//         >
//           {cardHeader("🖌️", "#f39c12", "Drawing Polygon")}
//           {cardBody(
//             "Draw custom polygons on the map to define areas of interest. Use them for analysis, visualization, or data overlays."
//           )}
//         </Paper>

//         {/* Region Explorer */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)")}
//           onClick={() => navigate("/regionalExplorer")}
//         >
//           {cardHeader("🌍", "#e74c3c", "Region Explorer")}
//           {cardBody(
//             "Explore regions with ease. Click on any area to get insights, boundaries, and regional details quickly."
//           )}
//         </Paper>

//         {/* Elevation Viewer */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)")}
//           onClick={() => navigate("/elevation")}
//         >
//           {cardHeader("⛰️", "#2980b9", "Elevation Viewer")}
//           {cardBody(
//             "Get elevation data for any point on the map. Useful for terrain analysis, construction, and geography studies."
//           )}
//         </Paper>

//         {/* Add Infrastructure */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)")}
//           onClick={() => navigate("/addInfra")}
//         >
//           {cardHeader("🏗️", "#16a085", "Add Infra")}
//           {cardBody(
//             "Add infrastructure data such as roads, buildings, and utilities. Perfect for mapping and planning urban or rural projects."
//           )}
//         </Paper>

//         {/* All-in-One Dashboard */}
//         <Paper
//           elevation={0}
//           sx={cardStyle("linear-gradient(135deg, #ffd6a5 0%, #fdffb6 100%)")}
//           onClick={() => navigate("/allTools")}
//         >
//           {cardHeader("🛠️", "#d35400", "All-in-One Dashboard")}
//           {cardBody(
//             "Access Map Measurement, Drawing Polygon, Region Explorer, Elevation Viewer, and Add Infra tools from one place."
//           )}
//         </Paper>
//       </Box>
//     </Box>
//   );
// }

// /* 🔹 Helper styles/components */
// const cardStyle = (background) => ({
//   flex: 1,
//   minWidth: 320,
//   p: 4,
//   borderRadius: 4,
//   background,
//   cursor: "pointer",
//   position: "relative",
//   overflow: "hidden",
//   border: "1px solid rgba(255, 255, 255, 0.3)",
//   backdropFilter: "blur(10px)",
//   transition: "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
//   boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
//   "&:hover": {
//     transform: "translateY(-12px) scale(1.03)",
//     boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
//   },
// });

// const cardHeader = (icon, color, title) => (
//   <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
//     <Box
//       sx={{
//         width: 48,
//         height: 48,
//         borderRadius: 3,
//         background: color,
//         color: "#fff",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         fontSize: "1.5rem",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//       }}
//     >
//       {icon}
//     </Box>
//     <Typography variant="h5" fontWeight="bold" sx={{ color: "#2c3e50" }}>
//       {title}
//     </Typography>
//   </Box>
// );

// const cardBody = (text) => (
//   <Typography variant="body1" sx={{ color: "#34495e", lineHeight: 1.6 }}>
//     {text}
//   </Typography>
// );

// import { Box, Typography, Paper } from "@mui/material";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [currentUser, setCurrentUser] = useState(
//     JSON.parse(localStorage.getItem("currentUser"))
//   );

//   useEffect(() => {
//     if (!currentUser) navigate("/");
//   }, [currentUser, navigate]);

//   useEffect(() => {
//     const handleStorageChange = () => {
//       const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
//       setCurrentUser(updatedUser);
//     };

//     window.addEventListener("storage", handleStorageChange);
//     const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
//     if (updatedUser) setCurrentUser(updatedUser);

//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   return (
//     <Box
//       sx={{
//         position: "fixed",
//         top: "6vh",
//         left: 0,
//         width: "100%",
//         height: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "flex-start",
//         justifyContent: "flex-start",
//         background: "linear-gradient(135deg, #e3f2fd, #ede7f6)",
//         p: 4,
//         boxSizing: "border-box",
//         overflowX: "hidden",
//         overflowY: "auto",
//       }}
//     >
//       <Typography variant="h4" gutterBottom>
//         Welcome, {currentUser?.username || "Guest"} 🎉
//       </Typography>
//       <Typography variant="body1" gutterBottom>
//         You are logged in as{" "}
//         <b>{currentUser?.role === "admin" ? "Admin" : "User"}</b>
//       </Typography>

//       <Box
//         sx={{
//           display: "flex",
//           gap: 3,
//           mt: 4,
//           width: "100%",
//           flexWrap: "wrap",
//         }}
//       >
//         {/* Box 1 - Map Section */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/mapMeasurement")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             🗺️ Map & Measurement
//           </Typography>
//           <Typography variant="body2">
//             Click here to open the interactive map where you can{" "}
//             <b>measure distances</b>, <b>draw polygons</b>, and visualize
//             geographical areas.
//           </Typography>
//         </Paper>

//         {/* Box 2 - Drawing Polygon Section */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #f6d365, #fda085)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/polygonDrawing")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             🔷 Drawing Polygon
//           </Typography>
//           <Typography variant="body2">
//             Create and manage <b>custom polygons</b> directly on the map. Define
//             regions by placing vertices, calculate <b>area</b>, and{" "}
//             <b>save polygons</b> for future reference.
//           </Typography>
//         </Paper>

//         {/* Box 3 - Add Infra Section */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/addInfra")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             🏗️ Add Infra Details
//           </Typography>
//           <Typography variant="body2">
//             Click here to add new <b>infrastructure details</b> to the system.
//             You can input <b>name</b>, <b>location</b>, <b>type</b>, and{" "}
//             <b>assign categories</b>. Manage infrastructure efficiently and
//             securely.
//           </Typography>
//         </Paper>

//         {/* Box 4 - Region Explorer Section */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/regionalExplorer")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             🌍 Region Explorer
//           </Typography>
//           <Typography variant="body2">
//             Click here to explore different <b>geographical boundaries</b>:
//           </Typography>
//           <ul style={{ marginTop: "8px" }}>
//             <li>🟢 All India’s state boundaries</li>
//             <li>🔵 A single state’s boundary</li>
//             <li>🟠 Different district boundaries</li>
//             <li>⚫ Custom regional views</li>
//           </ul>
//         </Paper>

//         {/* Box 5 - Elevation Section */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #d4fc79, #96e6a1)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/elevation")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             ⛰️ Elevation Viewer
//           </Typography>
//           <Typography variant="body2">
//             Explore the terrain and elevation data for any region. Visualize{" "}
//             <b>height variations</b>, <b>generate elevation profiles</b>, and
//             understand the topography interactively.
//           </Typography>
//         </Paper>

//         {/* Box 6 - All-in-One Dashboard */}
//         <Paper
//           elevation={4}
//           sx={{
//             flex: 1,
//             minWidth: 280,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg, #ffd6a5, #fdffb6)",
//             cursor: "pointer",
//             transition: "transform 0.2s",
//             "&:hover": { transform: "scale(1.03)" },
//           }}
//           onClick={() => navigate("/allTools")}
//         >
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             🛠️ All-in-One Dashboard
//           </Typography>
//           <Typography variant="body2">
//             Access <b>Map Measurement</b>, <b>Drawing Polygon</b>,{" "}
//             <b>Region Explorer</b>, <b>Elevation Viewer</b>, and{" "}
//             <b>Add Infra</b> functionalities from a single interface. Perfect
//             for admins and users who want quick access to all key tools in one
//             place.
//           </Typography>
//         </Paper>
//       </Box>
//     </Box>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonIcon from "@mui/icons-material/Person";
import TodayIcon from "@mui/icons-material/Today";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!currentUser) navigate("/");

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, [currentUser, navigate]);

  // Counts
  const totalUsers = users.length;
  const admins = users.filter((u) => u.role === "admin").length;
  const normalUsers = totalUsers - admins;
  const today = new Date().toDateString();
  const activeToday = users.filter((u) => u.lastLoginDate === today).length;

  // Recent Logins
  const recentLogins = [...users]
    .filter((u) => u.lastLoginDate)
    .sort((a, b) => new Date(b.lastLoginDate) - new Date(a.lastLoginDate))
    .slice(0, 5);

  // Growth Data (fake for now)
  const growthData = [
    { month: "Jan", users: 10 },
    { month: "Feb", users: 20 },
    { month: "Mar", users: 40 },
    { month: "Apr", users: 60 },
    { month: "May", users: 90 },
    { month: "Jun", users: 120 },
  ];

  // Quick Action Handlers
  const handleAddUser = () => alert("Add User clicked!");
  const handleManageRoles = () => alert("Manage Roles clicked!");
  const handleExportData = () => {
    const data = JSON.stringify(users, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "users.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: "8vh",
        left: 0,
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        color: "#f5f5f5",
        p: 4,
        boxSizing: "border-box",
        overflowX: "hidden",
        overflowY: "overlay", // ✅ overlay scrollbar

        // 🔹 Overlay Scrollbar Styling
        "&::-webkit-scrollbar": {
          width: "8px",
        },
        "&::-webkit-scrollbar-track": {
          background: "transparent", // invisible track
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "rgba(255,255,255,0.25)", // floating transparent
          borderRadius: "8px",
        },
        "&::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "rgba(255,255,255,0.4)",
        },

        scrollbarWidth: "thin", // Firefox
        scrollbarColor: "rgba(255,255,255,0.25) transparent", // Firefox
      }}
    >
      {/* Welcome Section */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontWeight: 700,
          background: "linear-gradient(90deg,#00c6ff,#0072ff)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Welcome, {currentUser?.username || "Guest"} 🎉
      </Typography>

      <Typography variant="body1" gutterBottom sx={{ color: "#ddd" }}>
        You are logged in as{" "}
        <b style={{ color: "#90caf9" }}>
          {currentUser?.role === "admin" ? "Admin" : "User"}
        </b>
      </Typography>

      {/* Dashboard Stat Cards */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={totalUsers}
            icon={<PeopleIcon />}
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Today"
            value={activeToday}
            icon={<TodayIcon />}
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Admins"
            value={admins}
            icon={<AdminPanelSettingsIcon />}
            color="#d32f2f"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Normal Users"
            value={normalUsers}
            icon={<PersonIcon />}
            color="#f57c00"
          />
        </Grid>
      </Grid>

      {/* Quick Actions (Admin only) */}
      {currentUser?.role === "admin" && (
        <Stack direction="row" spacing={2} sx={{ mt: 3, flexWrap: "wrap" }}>
          <Button
            variant="contained"
            startIcon={<AddCircleOutlineIcon />}
            onClick={handleAddUser}
            sx={{
              bgcolor: "#1976d2",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "#1565c0" },
            }}
          >
            Add User
          </Button>
          <Button
            variant="contained"
            startIcon={<ManageAccountsIcon />}
            onClick={handleManageRoles}
            sx={{
              bgcolor: "#2e7d32",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "#1b5e20" },
            }}
          >
            Manage Roles
          </Button>
          <Button
            variant="contained"
            startIcon={<FileDownloadIcon />}
            onClick={handleExportData}
            sx={{
              bgcolor: "#f57c00",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "#ef6c00" },
            }}
          >
            Export Data
          </Button>
        </Stack>
      )}

      {/* Recent Logins + Growth Chart */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        {/* Recent Logins Table */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              bgcolor: "#1e293b",
              color: "#fff",
              borderRadius: 3,
              boxShadow: 4,
              height: "100%",
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                Recent Logins
              </Typography>
              <TableContainer component={Paper} sx={{ bgcolor: "#0f172a" }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ color: "#90caf9" }}>Username</TableCell>
                      <TableCell sx={{ color: "#90caf9" }}>Role</TableCell>
                      <TableCell sx={{ color: "#90caf9" }}>
                        Last Login
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentLogins.map((user, i) => (
                      <TableRow key={i}>
                        <TableCell sx={{ color: "#fff" }}>
                          {user.username}
                        </TableCell>
                        <TableCell sx={{ color: "#ddd" }}>
                          {user.role}
                        </TableCell>
                        <TableCell sx={{ color: "#ddd" }}>
                          {user.lastLoginDate}
                        </TableCell>
                      </TableRow>
                    ))}
                    {recentLogins.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          sx={{ color: "#bbb", textAlign: "center" }}
                        >
                          No recent logins
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* User Growth Chart */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              bgcolor: "#1e293b",
              color: "#fff",
              borderRadius: 3,
              boxShadow: 4,
              height: "100%",
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ mb: 2, fontWeight: "bold", width: "20vw" }}
              >
                User Growth
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#555" />
                  <XAxis dataKey="month" stroke="#bbb" />
                  <YAxis stroke="#bbb" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderRadius: 8,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#00c6ff"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

// 🔹 Reusable Stat Card
function StatCard({ title, value, icon, color }) {
  return (
    <Card
      sx={{
        bgcolor: "#1e293b",
        color: "#fff",
        borderRadius: 3,
        boxShadow: 4,
        height: "100%", // ✅ Ensures equal height
        display: "flex", // ✅ Flex layout
        alignItems: "center",
      }}
    >
      <CardContent sx={{ width: "100%" }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
          sx={{ justifyContent: "space-between" }}
        >
          <Avatar
            sx={{
              bgcolor: color,
              width: 56,
              height: 56,
              fontSize: 28,
              boxShadow: 3,
            }}
          >
            {icon}
          </Avatar>
          <Box sx={{ textAlign: "right" }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", fontSize: "1rem", color: "#bbb" }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", mt: 0.5, color: "#fff" }}
            >
              {value}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
