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
  Divider,
  ListItemButton
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";

// ✅ Global Theme override to remove black focus border
const theme = createTheme({
  zIndex: {
    appBar: 1100,
    drawer: 1200,
    modal: 4000, // ⬅️ raise menus/popovers
    tooltip: 5000 // optional
  },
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
        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/dashboard")}>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>
        <Divider />

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/network")}>
            <ListItemText primary="Network" />
          </ListItemButton>
        </ListItem>
        <Divider />

        {currentUser?.role === "admin" && (
          <>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/createUser")}>
                <ListItemText primary="👥 User Management" />
              </ListItemButton>
            </ListItem>
            <Divider />

            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/regionalManagement")}>
                <ListItemText primary="🌍 Regional Management" />
              </ListItemButton>
            </ListItem>
            <Divider />
          </>
        )}

        {formattedLoginTime && (
          <>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary={`⏰ ${formattedLoginTime}`} />
              </ListItemButton>
            </ListItem>
            <Divider />
          </>
        )}

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/profile")}>
            <ListItemText primary="👤 Profile" />
          </ListItemButton>
        </ListItem>
        <Divider />

        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemText primary="🚪 Logout" />
          </ListItemButton>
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
                    PaperProps={{
                      sx: {
                        zIndex: 2000 // ✅ Higher than SearchBox
                      }
                    }}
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
