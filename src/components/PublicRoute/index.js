
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const loggedInUser = localStorage.getItem("loggedInUser");

  // Redirect logged-in users to dashboard
  if (loggedInUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
