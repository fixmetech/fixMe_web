import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RegistrationWizard from "./components/registration/RegistrationWizard";
import { CommonPopupProvider } from "./components/CommonPopupProvider";

import AdminDashboard from "./pages/AdminDashboard";
import ServiceDashboard from "./pages/ServiceDashboard";
import AuthGuard from "./components/auth/AuthGuard";
import ModeratorDashboard from './pages/ModeratorDashboard';
import NotFoundPage from "./pages/NotFountPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";

function App() {
  return (
    <CommonPopupProvider> {/* Wrap the whole app */}
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public routes with auth guard to redirect if already logged in */}
            <Route
              path="/login"
              element={<LoginPage />}
            />
            <Route
              path="/register"
              element={
                <AuthGuard requireAuth={false}>
                  <RegistrationWizard />
                </AuthGuard>
              }
            />

            {/* Protected admin routes */}
            <Route
              path="/admin/*"
              element={
                <AuthGuard requireAuth={true} allowedRoles={["admin"]}>
                  <AdminDashboard />
                </AuthGuard>
              }
            />

            {/* Protected service routes */}
            <Route
              path="/service/*"
              element={
                <AuthGuard
                  requireAuth={true}
                  allowedRoles={["service", "serviceCenter"]}
                >
                  <ServiceDashboard />
                </AuthGuard>
              }
            />

            {/* Protected moderator routes */}
            <Route
              path="/moderator/*"
              element={
                <AuthGuard
                  requireAuth={true}
                  allowedRoles={["moderator"]}
                >
                  <ModeratorDashboard />
                </AuthGuard>
              }
            />

            {/* Home route - should redirect authenticated users to their dashboard */}
            <Route
              path="/home"
              element={
                <AuthGuard requireAuth={false}>
                  <HomePage />
                </AuthGuard>
              }
            />

            {/* Unauthorized route */}
            <Route
              path="/unauthorized"
              element={
                  <UnauthorizedPage />
              }
            />

            {/* Public routes with navigation */}
            <Route path="/" element={<Navigate to="/home" />} />
            <Route
              path="/*"
              element={<NotFoundPage />}
            />
          </Routes>
        </div>
      </Router>
    </CommonPopupProvider>
  );
}

export default App;
