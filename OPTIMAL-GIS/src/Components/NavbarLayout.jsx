// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Button,
//   Avatar,
//   IconButton,
//   Menu,
//   MenuItem,
//   Box,
//   Chip,
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   Divider,
// } from "@mui/material";
// import { useState, useEffect } from "react";
// import { useNavigate, Outlet } from "react-router-dom";
// import MenuIcon from "@mui/icons-material/Menu";

// export default function NavbarLayout() {
//   const navigate = useNavigate();
//   const [currentUser, setCurrentUser] = useState(
//     JSON.parse(localStorage.getItem("currentUser"))
//   );

//   const [anchorEl, setAnchorEl] = useState(null);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [adminAnchorEl, setAdminAnchorEl] = useState(null); // For Administration dropdown
//   const [loginTime, setLoginTime] = useState(
//     localStorage.getItem("loginTime")
//       ? new Date(localStorage.getItem("loginTime"))
//       : null
//   );

//   const open = Boolean(anchorEl);
//   const adminOpen = Boolean(adminAnchorEl);

//   useEffect(() => {
//     const handleStorageChange = () => {
//       const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
//       setCurrentUser(updatedUser);

//       const storedTime = localStorage.getItem("loginTime");
//       setLoginTime(storedTime ? new Date(storedTime) : null);
//     };

//     window.addEventListener("storage", handleStorageChange);
//     window.addEventListener("userUpdated", handleStorageChange);

//     return () => {
//       window.removeEventListener("storage", handleStorageChange);
//       window.removeEventListener("userUpdated", handleStorageChange);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("currentUser");
//     localStorage.removeItem("loginTime"); // clear login time
//     setCurrentUser(null);
//     setLoginTime(null);
//     navigate("/");
//   };

//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);

//   const handleDrawerToggle = () => setDrawerOpen(!drawerOpen);

//   const handleAdminMenuOpen = (event) => setAdminAnchorEl(event.currentTarget);
//   const handleAdminMenuClose = () => setAdminAnchorEl(null);

//   // Format login time
//   const formattedLoginTime = loginTime
//     ? loginTime.toLocaleString("en-US", {
//         dateStyle: "medium",
//         timeStyle: "short",
//       })
//     : null;

//   return (
//     <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
//       <AppBar
//         position="fixed"
//         sx={{
//           background:
//             "linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)",
//           backdropFilter: "blur(20px)",
//           borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
//           boxShadow:
//             "0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)",
//           height: { xs: "60px", sm: "64px", md: "72px", lg: "80px" },
//           justifyContent: "center",
//         }}
//       >
//         <Toolbar
//           sx={{
//             position: "relative",
//             padding: { xs: "0px 8px", sm: "0px 16px" },
//           }}
//         >
//           {/* Hamburger Menu for small screens */}
//           <IconButton
//             edge="start"
//             color="inherit"
//             aria-label="menu"
//             sx={{
//               mr: 2,
//               display: { xs: "flex", md: "none" },
//             }}
//             onClick={handleDrawerToggle}
//           >
//             <MenuIcon />
//           </IconButton>

//           <Typography
//             variant="h5"
//             sx={{
//               flexGrow: 1,
//               fontWeight: 700,
//               background:
//                 "linear-gradient(135deg, #ffffff 0%, #f0f8ff 50%, #e6f3ff 100%)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               backgroundClip: "text",
//               textShadow: "0 2px 4px rgba(0,0,0,0.1)",
//               letterSpacing: "0.5px",
//               fontSize: { xs: "1rem", sm: "1.2rem", md: "1.5rem" },
//               textAlign: { xs: "center", sm: "left" },
//             }}
//           >
//             ✨ Optimal GIS Dashboard
//           </Typography>

//           {/* Buttons + Avatar */}
//           <Box
//             sx={{
//               display: { xs: "none", md: "flex" },
//               alignItems: "center",
//               gap: 2,
//             }}
//           >
//             <Button
//               onClick={() => navigate("/dashboard")}
//               sx={{
//                 background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
//                 color: "#2c3e50",
//                 fontWeight: 700,
//                 borderRadius: 3,
//                 px: 1.5,
//                 py: 0.5,
//                 textTransform: "none",
//               }}
//             >
//               🏠 Dashboard
//             </Button>

//             <Button
//               onClick={() => navigate("/network")}
//               sx={{
//                 background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
//                 color: "#2c3e50",
//                 fontWeight: 700,
//                 borderRadius: 3,
//                 px: 1.5,
//                 py: 0.5,
//                 textTransform: "none",
//               }}
//             >
//               🗼 Network
//             </Button>

//             {/* Administration dropdown only for admin */}
//             {currentUser?.role === "admin" && (
//               <>
//                 <Button
//                   onClick={handleAdminMenuOpen}
//                   sx={{
//                     background:
//                       "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
//                     color: "#2c3e50",
//                     fontWeight: 700,
//                     borderRadius: 3,
//                     px: 1.5,
//                     py: 0.5,
//                     textTransform: "none",
//                   }}
//                 >
//                   🎫 Administration
//                 </Button>

//                 <Menu
//                   anchorEl={adminAnchorEl}
//                   open={adminOpen}
//                   onClose={handleAdminMenuClose}
//                   anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//                   transformOrigin={{ vertical: "top", horizontal: "right" }}
//                 >
//                   <MenuItem
//                     onClick={() => {
//                       handleAdminMenuClose();
//                       navigate("/createUser");
//                     }}
//                   >
//                     👥 User Management
//                   </MenuItem>
//                   <MenuItem
//                     onClick={() => {
//                       handleAdminMenuClose();
//                       navigate("/regionalManagement");
//                     }}
//                   >
//                     🌍 Regional Management
//                   </MenuItem>
//                 </Menu>
//               </>
//             )}

//             <Chip
//               label={currentUser?.role === "admin" ? "🔱 Admin" : "👤 User"}
//               sx={{
//                 background: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
//                 color: "#2c3e50",
//                 fontWeight: 700,
//                 fontSize: { xs: "0.7rem", sm: "0.75rem" },
//                 height: 32,
//               }}
//             />

//             {/* Show login time if logged in */}
//             {formattedLoginTime && (
//               <Typography
//                 variant="body2"
//                 sx={{
//                   color: "white",
//                   mr: 2,
//                   fontWeight: 500,
//                   fontSize: { xs: "0.7rem", sm: "0.85rem" },
//                 }}
//               >
//                 ⏰ Logged in: {formattedLoginTime}
//               </Typography>
//             )}

//             {/* Avatar */}
//             <IconButton onClick={handleMenuOpen}>
//               <Avatar
//                 src={currentUser?.profileImage || ""}
//                 sx={{
//                   width: 40,
//                   height: 40,
//                   background:
//                     "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//                   color: "#fff",
//                 }}
//               >
//                 {!currentUser?.profileImage &&
//                   (currentUser?.username?.charAt(0).toUpperCase() || "U")}
//               </Avatar>
//             </IconButton>
//           </Box>
//         </Toolbar>
//       </AppBar>

//       {/* Drawer for small screens */}
//       <Drawer
//         anchor="left"
//         open={drawerOpen}
//         onClose={handleDrawerToggle}
//         sx={{ display: { md: "none" } }}
//       >
//         <Box
//           sx={{
//             width: 250,
//             height: "100%",
//             background:
//               "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
//             color: "#fff",
//           }}
//         >
//           <List>
//             <ListItem button onClick={() => navigate("/dashboard")}>
//               <ListItemText primary="🏠 Dashboard" />
//             </ListItem>
//             <ListItem button onClick={() => navigate("/network")}>
//               <ListItemText primary="🗼 Network" />
//             </ListItem>
//             {currentUser?.role === "admin" && (
//               <>
//                 <ListItem button onClick={() => navigate("/createUser")}>
//                   <ListItemText primary="👥 User Management" />
//                 </ListItem>
//                 <ListItem
//                   button
//                   onClick={() => navigate("/regionalManagement")}
//                 >
//                   <ListItemText primary="🌍 Regional Management" />
//                 </ListItem>
//               </>
//             )}
//             <ListItem button onClick={() => navigate("/profile")}>
//               <ListItemText primary="👤 View Profile" />
//             </ListItem>
//             <Divider />
//             <ListItem button onClick={handleLogout}>
//               <ListItemText primary="🚪 Logout" />
//             </ListItem>
//           </List>
//         </Box>
//       </Drawer>

//       <Box sx={{ flexGrow: 1, overflow: "auto", pt: 8 }}>
//         <Toolbar />
//         <Outlet />
//       </Box>

//       {/* User Profile & Logout */}
//       <Menu
//         anchorEl={anchorEl}
//         open={open}
//         onClose={handleMenuClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//         transformOrigin={{ vertical: "top", horizontal: "right" }}
//       >
//         <MenuItem
//           onClick={() => {
//             handleMenuClose();
//             navigate("/profile");
//           }}
//         >
//           👤 View Profile
//         </MenuItem>
//         <MenuItem
//           onClick={() => {
//             handleMenuClose();
//             handleLogout();
//           }}
//         >
//           🚪 Logout
//         </MenuItem>
//       </Menu>
//     </Box>
//   );
// }

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  CssBaseline,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";

// ✅ Global Theme override to remove black focus border
const theme = createTheme({
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          "&:focus": {
            outline: "none"
          }
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          "&:focus": {
            outline: "none",
            backgroundColor: "transparent" // keeps background clean
          }
        }
      }
    }
  }
});

export default function NavbarLayout() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );
  const [loginTime, setLoginTime] = useState(
    localStorage.getItem("loginTime")
      ? new Date(localStorage.getItem("loginTime"))
      : null
  );

  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [adminMenuAnchor, setAdminMenuAnchor] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const userMenuOpen = Boolean(userMenuAnchor);
  const adminMenuOpen = Boolean(adminMenuAnchor);

  // Save login time on mount if not already set
  useEffect(() => {
    if (currentUser && !loginTime) {
      const now = new Date();
      localStorage.setItem("loginTime", now.toISOString());
      setLoginTime(now);
    }
  }, [currentUser, loginTime]);

  const handleUserMenuOpen = (event) => setUserMenuAnchor(event.currentTarget);
  const handleUserMenuClose = () => setUserMenuAnchor(null);

  const handleAdminMenuOpen = (event) =>
    setAdminMenuAnchor(event.currentTarget);
  const handleAdminMenuClose = () => setAdminMenuAnchor(null);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("loginTime");
    setCurrentUser(null);
    setLoginTime(null);
    navigate("/");
  };

  // Format login time
  const formattedLoginTime = loginTime
    ? loginTime.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : null;

  // Mobile Drawer toggle
  const toggleDrawer = (open) => () => {
    setMobileOpen(open);
  };

  // Drawer menu items
  const drawerContent = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <Typography
        variant="h6"
        sx={{ p: 2, fontWeight: "bold", textAlign: "center" }}
      >
        🌐 Optimal GIS
      </Typography>
      <Divider />
      <List>
        <ListItem button onClick={() => navigate("/dashboard")}>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <Divider />
        <ListItem button onClick={() => navigate("/network")}>
          <ListItemText primary="Network" />
        </ListItem>
        <Divider />
        {currentUser?.role === "admin" && (
          <>
            <ListItem button onClick={() => navigate("/createUser")}>
              <ListItemText primary="👥 User Management" />
            </ListItem>
            <Divider />
            <ListItem button onClick={() => navigate("/regionalManagement")}>
              <ListItemText primary="🌍 Regional Management" />
            </ListItem>
            <Divider />
          </>
        )}
        {formattedLoginTime && (
          <>
            <ListItem>
              <ListItemText primary={`⏰ ${formattedLoginTime}`} />
            </ListItem>
            <Divider />
          </>
        )}
        <ListItem button onClick={() => navigate("/profile")}>
          <ListItemText primary="👤 Profile" />
        </ListItem>
        <Divider />
        <ListItem button onClick={handleLogout}>
          <ListItemText primary="🚪 Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        {/* Top Navbar */}
        <AppBar position="fixed" sx={{ background: "#1976d2" }}>
          <Toolbar>
            {/* Mobile Menu Icon */}
            <Box sx={{ display: { xs: "block", md: "none" }, mr: 2 }}>
              <IconButton
                color="inherit"
                edge="start"
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Logo */}
            <Typography
              variant="h6"
              sx={{ flexGrow: 1, fontWeight: "bold", cursor: "pointer" }}
              // onClick={() => navigate("/dashboard")}
            >
              🌐 Optimal GIS Dashboard
            </Typography>

            {/* Desktop Navigation */}
            <Box
              sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
            >
              <Button color="inherit" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <Button color="inherit" onClick={() => navigate("/network")}>
                Network
              </Button>

              {/* Administration dropdown only for Admin */}
              {currentUser?.role === "admin" && (
                <>
                  <Button color="inherit" onClick={handleAdminMenuOpen}>
                    Administration ⬇️
                  </Button>
                  <Menu
                    anchorEl={adminMenuAnchor}
                    open={adminMenuOpen}
                    onClose={handleAdminMenuClose}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                  >
                    <MenuItem
                      onClick={() => {
                        handleAdminMenuClose();
                        navigate("/users/list");
                      }}
                    >
                      👥 User Management
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        handleAdminMenuClose();
                        navigate("/regionalManagement");
                      }}
                    >
                      🌍 Regional Management
                    </MenuItem>
                  </Menu>
                </>
              )}

              {/* Login Time */}
              {formattedLoginTime && (
                <Typography
                  variant="body2"
                  sx={{
                    mx: 2,
                    fontWeight: 500,
                    display: { xs: "none", sm: "block" }
                  }}
                >
                  ⏰ {formattedLoginTime}
                </Typography>
              )}

              {/* User Avatar */}
              <IconButton onClick={handleUserMenuOpen} sx={{ ml: 2 }}>
                <Avatar sx={{ bgcolor: "orange" }}>
                  {currentUser?.username?.charAt(0).toUpperCase() || "U"}
                </Avatar>
              </IconButton>
            </Box>

            {/* User Menu (Desktop) */}
            <Menu
              anchorEl={userMenuAnchor}
              open={userMenuOpen}
              onClose={handleUserMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem
                onClick={() => {
                  handleUserMenuClose();
                  navigate("/profile");
                }}
              >
                👤 Profile
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleUserMenuClose();
                  handleLogout();
                }}
              >
                🚪 Logout
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Mobile Drawer */}
        <Drawer anchor="left" open={mobileOpen} onClose={toggleDrawer(false)}>
          {drawerContent}
        </Drawer>

        {/* Page Content */}
        <Box sx={{ flexGrow: 1, pt: 8, background: "#f9f9f9" }}>
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
