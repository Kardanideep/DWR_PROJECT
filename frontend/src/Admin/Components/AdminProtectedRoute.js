import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  console.log("tokrn",token)

  // ❌ Not logged in → redirect to price (login) page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ✅ Logged in → allow access
  return children;
};

export default AdminProtectedRoute;
