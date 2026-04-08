import { Outlet, Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const ProtectedRoutes = () => {
  const { jwtToken } = useAuthContext();

  if (jwtToken === "") {
    return <Navigate to="/" />;
  } else {
    return <Outlet />;
  }
};

export default ProtectedRoutes;