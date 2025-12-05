import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

export default function ProtectedRoute({ children }) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return <Loader />;

  if (!user) {
    // remember where user was going; Login should redirect back
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
