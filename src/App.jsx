import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePageUI from "./pages/HomePageUI";
import RegistrationWizard from "./components/registration/RegistrationWizard";

import AdminDashboard from "./pages/AdminDashboard";
import "./index.css";
import ServiceDashboard from "./pages/ServiceDashboard";
import AuthGuard from "./components/auth/AuthGuard";
import ModeratorDashboard from './pages/ModeratorDashboard';


function App() {
  return (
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
                <HomePageUI />
              </AuthGuard>
            }
          />

          {/* Public routes with navigation */}
          <Route path="/" element={<Navigate to="/home" />} />
          <Route
            path="/*"
            element={
              <div>
                <HomePageUI />
              </div>
            }
          />
        </Routes>
      </div>
    </Router>

  );
}

export default App;
