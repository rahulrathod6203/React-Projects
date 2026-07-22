import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../../utils/authUtils";

const ProtectedRoute = ({ children }) => {
  if (!isLoggedIn()) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
