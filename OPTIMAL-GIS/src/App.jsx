// import { Route, Routes, useLocation } from "react-router-dom";
// import LogIn from "./Components/LogIn";
// import SignUp from "./Components/SignUp";
// import ForgotPassword from "./Components/ForgotPassword";
// import Dashboard from "./Components/Dashboard";
// import Profile from "./Components/Profile";
// import CreateUser from "./Components/CreateUser";
// import NavbarLayout from "./Components/NavbarLayout";
// import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
// import MapMeasurement from "./Components/MapMeasurement";

// import AdminRoute from "./Components/AdminRoute"; // ✅ import
// import ElevationViewer from "./Components/ElevationViewer";
// import AddInfra from "./Components/AddInfra";
// import AllToolContainer from "./Components/AllToolContainer";
// import PolygonDraw from "./Components/PolygonDraw";
// import ReginalExplorer from "./Components/RegionalExplorer";
// import SearchPlace from "./Components/SearchPlace";

// const theme = createTheme({
//   typography: { fontFamily: "'Poppins', sans-serif" },
//   palette: {
//     primary: { main: "#1976d2" },
//     secondary: { main: "#9c27b0" },
//     success: { main: "#2e7d32" },
//   },
// });

// export default function App() {
//   const location = useLocation();
//   const isAuthPage =
//     location.pathname === "/" ||
//     location.pathname === "/signUp" ||
//     location.pathname === "/forgotPassword";

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       {isAuthPage ? (
//         <div
//           style={{
//             minHeight: "100vh",
//             background: "linear-gradient(135deg, #e3f2fd, #ede7f6)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Routes>
//             <Route path="/" element={<LogIn />} />
//             <Route path="/signUp" element={<SignUp />} />
//             <Route path="/forgotPassword" element={<ForgotPassword />} />
//           </Routes>
//         </div>
//       ) : (
//         <Routes>
//           <Route element={<NavbarLayout />}>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/profile" element={<Profile />} />

//             {/* ✅ Admin protected route */}
//             <Route
//               path="/createUser"
//               element={
//                 <AdminRoute>
//                   <CreateUser />
//                 </AdminRoute>
//               }
//             />

//             <Route path="/mapMeasurement" element={<MapMeasurement />} />
//             <Route path="/polygonDrawing" element={<PolygonDraw />} />
//             <Route path="/addInfra" element={<AddInfra />} />
//             <Route path="/regionalExplorer" element={<ReginalExplorer />} />
//             <Route path="/elevation" element={<ElevationViewer />} />
//             <Route path="/allTools" element={<AllToolContainer />} />
//             <Route path="/searchPlaces" element={<SearchPlace />} />
//           </Route>
//         </Routes>
//       )}
//     </ThemeProvider>
//   );
// }

/**
 * Main Application Component
 *
 * This is the root component that handles routing and theming for the application.
 * It conditionally renders either authentication pages or the main application
 * based on the current route.
 */

// React and routing
import { Route, Routes, useLocation } from "react-router-dom";

// Authentication components
import LogIn from "./Components/LogIn";
import SignUp from "./Components/SignUp";
import ForgotPassword from "./Components/ForgotPassword";

// Main application components
import Dashboard from "./Components/Dashboard";
import Profile from "./Components/Profile";
import CreateUser from "./Components/CreateUser";
import NavbarLayout from "./Components/NavbarLayout";

// Map and tool components
import MapMeasurement from "./Components/MapMeasurement";
import ElevationViewer from "./Components/ElevationViewer";
import AddInfra from "./Components/AddInfra";
import PolygonDraw from "./Components/PolygonDraw";
import ReginalExplorer from "./Components/RegionalExplorer";

import AllToolContainer from "./Components/AllToolContainer";

import Network from "./Components/Network";

// UI and theming
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

// Authentication
import AdminRoute from "./Components/AdminRoute";
import RegionalManagement from "./Components/RegionalManagement";
import UserManagement from "./Components/UserManagement";

// import "./App.css"

/**
 * Application Theme Configuration
 *
 * Defines the global theme settings including:
 * - Typography: Sets the default font family
 * - Color Palette: Primary, secondary, and success colors used throughout the app
 */
const theme = createTheme({
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
  palette: {
    primary: { main: "#1976d2" }, // Blue
    secondary: { main: "#9c27b0" }, // Purple
    success: { main: "#2e7d32" }, // Green
  },
});

/**
 * Main App Component
 *
 * Handles routing and layout based on authentication status.
 * - For authentication pages (login, signup, forgot password): Renders a clean layout
 * - For authenticated routes: Renders the main application with appropriate layout
 */
export default function App() {
  // Get current location to determine if we're on an auth page
  const location = useLocation();

  // Check if current route is an authentication page
  const isAuthPage = ["/", "/signUp", "/forgotPassword"].includes(
    location.pathname
  );

  return (
    <ThemeProvider theme={theme}>
      {/* Apply baseline CSS reset */}
      <CssBaseline />

      {isAuthPage ? (
        <Routes>
          {/* LogIn already has its own layout (LeftImage + form) */}
          <Route path="/" element={<LogIn />} />

          {/* SignUp and ForgotPassword still get the gradient background */}
          <Route
            path="/signUp"
            element={
              <div
                style={{
                  minHeight: "100vh",
                  background: "linear-gradient(135deg, #e3f2fd, #ede7f6)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "1rem",
                }}
              >
                <SignUp />
              </div>
            }
          />
          <Route
            path="/forgotPassword"
            element={
              <div
                style={{
                  minHeight: "100vh",
                  background: "linear-gradient(135deg, #e3f2fd, #ede7f6)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "1rem",
                }}
              >
                <ForgotPassword />
              </div>
            }
          />
        </Routes>
      ) : (
        // main app routes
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

          <Route path="/mapMeasurement" element={<MapMeasurement />} />
          <Route path="/polygonDrawing" element={<PolygonDraw />} />
          <Route path="/addInfra" element={<AddInfra />} />
          <Route path="/regionalExplorer" element={<ReginalExplorer />} />
          <Route path="/elevation" element={<ElevationViewer />} />
        </Routes>
      )}
    </ThemeProvider>
  );
}
