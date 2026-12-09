
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ForgotPassword from "./components/ForgotPassword";
import Register from "./components/Register";
import VendorRegistration from "./components/VendorRegistration";
import VendorDirectory from "./components/VendorDirectory";
import VendorProfile from "./components/VendorProfile";
import ContractManagement from "./components/ContractManagement";
import VendorAnalytics from "./components/VendorAnalytics";
import Documents from "./components/Documents";
import Notifications from "./components/Notifications";
import Settings from "./components/Settings";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vendor-registration"element={<VendorRegistration />} />
        <Route path="/vendors" element={<VendorDirectory />} />
        <Route path="/vendor-profile" element={<VendorProfile />} />
        <Route path="/contracts"element={<ContractManagement />} />
        <Route path="/analytics" element={<VendorAnalytics />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
