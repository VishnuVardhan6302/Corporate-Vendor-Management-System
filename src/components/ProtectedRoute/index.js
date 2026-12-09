
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const location = useLocation();

  // Check whether a user is logged in
  const loggedInUser = localStorage.getItem("loggedInUser");

  // Redirect unauthenticated users to login
  if (!loggedInUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Allow authenticated users to access protected pages
  return <Outlet />;
};

export default ProtectedRoute;
