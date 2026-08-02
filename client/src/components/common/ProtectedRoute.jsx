import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Loader } from "./Loader";

export const ProtectedRoute = ({ children, adminOnly = false, requireSubscription = false }) => {
  const { user, loading, isAdmin, hasActiveAccess } = useAuth();
  const location = useLocation();

  if (loading) return <Loader />;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (requireSubscription && !hasActiveAccess && !isAdmin) {
    return <Navigate to="/plans" state={{ message: "Active subscription required" }} replace />;
  }

  return children;
};