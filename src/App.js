
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

// Authentication pages
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";

// Application pages
import Dashboard from "./components/Dashboard";
import VendorRegistration from "./components/VendorRegistration";
import VendorDirectory from "./components/VendorDirectory";
import VendorProfile from "./components/VendorProfile";
import ContractManagement from "./components/ContractManagement";
import VendorAnalytics from "./components/VendorAnalytics";
import Documents from "./components/Documents";
import Notifications from "./components/Notifications";
import Settings from "./components/Settings";

/* =====================================
   PROTECTED ROUTE
===================================== */

const ProtectedRoute = () => {
  const location = useLocation();

  const loggedInUser = localStorage.getItem("loggedInUser");

  if (!loggedInUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
};

/* =====================================
   PUBLIC ROUTE
===================================== */

const PublicRoute = () => {
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

/* =====================================
   MAIN APP
===================================== */

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* =================================
            PUBLIC ROUTES
        ================================= */}

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
        </Route>

        {/* =================================
            PROTECTED ROUTES
        ================================= */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/vendor-registration"
            element={<VendorRegistration />}
          />

          <Route
            path="/vendors"
            element={<VendorDirectory />}
          />

          <Route
            path="/vendor-profile"
            element={<VendorProfile />}
          />

          <Route
            path="/contracts"
            element={<ContractManagement />}
          />

          <Route
            path="/analytics"
            element={<VendorAnalytics />}
          />

          <Route
            path="/documents"
            element={<Documents />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        {/* =================================
            INVALID ROUTES
        ================================= */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
