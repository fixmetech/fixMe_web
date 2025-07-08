import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/CommonAuth';

import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SignUp from './pages/SignUp';

import AdminDashboard from './pages/AdminDashboard';
import './index.css';
import ServiceDashboard from './pages/ServiceDashboard';


const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();
  // return isAuthenticated ? children : <Navigate to="/login" />;

  // if (loading) return null;

  if(!isAuthenticated) {
    return <Navigate to="/home"/>;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to appropriate dashboard if role doesn't match
    return user.role === 'admin' ? (
      <Navigate to="/admin" />
    ) : (
      <Navigate to="/service" />
    );
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  // return !isAuthenticated ? children : <Navigate to="/admin" />;

  
  if (!isAuthenticated || !user) {
    return children; // Show login
  }

  return user.role === 'admin' ? (
    <Navigate to = "/admin"/>
  ) : (
    <Navigate to = "/service"/>
  );

};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <LoginPage />
                </PublicRoute>
              } 
            />
            <Route 
              path="/signup" 
              element={
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              } 
            />
             <Route 
              path="/*" 
              element={
                <PublicRoute>
                  <HomePage />
                </PublicRoute>
              } 
            />
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/service/*" 
              element={
                <ProtectedRoute>
                  <ServiceDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="/" element={<Navigate to="/admin" />} />
            <Route path="/" element={<Navigate to="/service" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;