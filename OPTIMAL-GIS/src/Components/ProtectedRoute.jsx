import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) return <Navigate to="/" replace />; // Not logged in

  if (adminOnly && currentUser.role !== "admin") {
    // Only admins can access
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
