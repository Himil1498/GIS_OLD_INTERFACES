import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser || currentUser.role !== "admin") {
    // Redirect non-admins to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
