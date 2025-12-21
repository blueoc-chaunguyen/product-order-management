import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./useAuth";
import Spinner from "../ui/Spinner/Spinner";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isCheckingAuth } = useAuth();
  const location = useLocation();

  if (isCheckingAuth) return <Spinner label="Checking authentication..." />;

  if (!isAuthenticated) {
    const from = `${location.pathname}${location.search || ""}${location.hash || ""}`;
    return <Navigate to="/login" replace state={{ from }} />;
  }

  return children;
}
