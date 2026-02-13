import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const vendorToken = localStorage.getItem("vendorToken");
  const userToken = localStorage.getItem("userToken");


  if (role === "vendor" && !vendorToken) {
    return <Navigate to="/vendor/login" replace />;
  }

  if (role === "user" && !userToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
