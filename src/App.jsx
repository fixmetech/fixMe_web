import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";

import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import SignUp from "./pages/SignUp";
import ServiceCenterSignUp from "./pages/ServiceCenterSignUp";
import RegistrationWizard from "./components/registration/RegistrationWizard";

import AdminDashboard from "./pages/AdminDashboard";
import "./index.css";
import ServiceDashboard from "./pages/ServiceDashboard";
import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/service-center-signup" element={<ServiceCenterSignUp />} />
          <Route path="/register" element={<RegistrationWizard />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute requireAuth={true} allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/service/*"
            element={
              <ProtectedRoute requireAuth={true} allowedRoles={['service']}>
                <ServiceDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/*" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
