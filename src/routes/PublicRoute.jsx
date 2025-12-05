import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

export default function PublicRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) return <Loader />;
  if (user) return <Navigate to="/" replace />;

  return children;
}
