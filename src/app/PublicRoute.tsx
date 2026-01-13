import { Navigate } from "react-router-dom";
import { getToken, getUser } from "../utils/auth";
import type { JSX } from "react";

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const token = getToken();
  const user = getUser();

  if (token && user) {
    if (user.role === "Driver") return <Navigate to="/dashboard/driver" replace />;
    if (user.role === "Dispatcher") return <Navigate to="/dashboard/dispatcher" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;