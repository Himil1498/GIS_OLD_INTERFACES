// src/App.jsx
import { lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

import Network from "./Components/Network";
import AdminRoute from "./Components/AdminRoute";
import RegionalManagement from "./Components/RegionalManagement";
import UserManagement from "./Components/UserManagement";

// Lazy load components
const LogIn = lazy(() => import("./Components/LogIn"));
const NavbarLayout = lazy(() => import("./Components/NavbarLayout"));
const Dashboard = lazy(() => import("./Components/Dashboard"));
const Profile = lazy(() => import("./Components/Profile"));
const CreateUser = lazy(() => import("./Components/CreateUser"));
const AllToolContainer = lazy(() =>
  import("./Components/AllToolContainer/AllToolContainer")
);

const theme = createTheme({
  typography: { fontFamily: "'Poppins', sans-serif" },
  palette: {
    primary: { main: "#1976d2" },
    secondary: { main: "#9c27b0" },
    success: { main: "#2e7d32" }
  }
});

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isAuthPage ? (
        <Routes>
          <Route path="/" element={<LogIn />} />
        </Routes>
      ) : (
        <Routes>
          <Route element={<NavbarLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/network" element={<Network />} />
            <Route
              path="/users/add"
              element={
                <AdminRoute>
                  <CreateUser />
                </AdminRoute>
              }
            />
            <Route path="/allTools" element={<AllToolContainer />} />
            <Route path="/profile" element={<Profile />} />
            <Route
              path="/regionalManagement"
              element={<RegionalManagement />}
            />
            <Route path="/users/list" element={<UserManagement />} />
          </Route>
        </Routes>
      )}
    </ThemeProvider>
  );
}
