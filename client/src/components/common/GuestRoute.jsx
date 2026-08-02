import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Loader } from "./Loader";

export const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;

  // Agar user already logged-in hai, toh home page '/' par bhej do
  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};