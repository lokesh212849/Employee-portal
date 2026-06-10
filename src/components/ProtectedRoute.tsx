<<<<<<< HEAD
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }: any) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
}

=======
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }: any) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
}

>>>>>>> 6e197d96c547dd9441d74c16337124c9802e7a86
export default ProtectedRoute;