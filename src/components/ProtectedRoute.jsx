import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

// allowedRoles omitted -> any authenticated user may access.
// allowedRoles provided -> only those roles may access; everyone else
// is redirected to /unauthorized (still logged in, just not permitted).
export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <p>Checking session...</p>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}
