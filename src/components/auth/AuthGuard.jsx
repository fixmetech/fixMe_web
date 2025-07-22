import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../ui/LoadingSpinner';
import { use } from 'react';

/**
 * AuthGuard component that protects routes and handles authentication state
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to render when authenticated
 * @param {boolean} props.requireAuth - Whether authentication is required (default: true)
 * @param {string[]} props.allowedRoles - Array of roles allowed to access this route
 * @param {string} props.redirectTo - Where to redirect unauthenticated users (default: '/login')
 * @param {React.ReactNode} props.fallback - Component to show while loading
 */
const AuthGuard = ({ 
  children, 
  requireAuth = true, 
  allowedRoles = null,
  redirectTo = '/login',
  fallback = null
}) => {
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getdefaultRedirect = (role) => {
    switch(role) {
      case 'admin':
        return '/admin';
      case 'service':
        return '/service';
      case 'serviceCenter':
        return '/service-center';
      case 'moderator':
        return '/moderator';
      default:
        return '/home';
    }
  }

  useEffect(() => {
    console.log('running auth guard');

    // Don't redirect while still loading
    if (loading) return;
    
    console.log('User:', user);
    console.log('Is Authenticated:', isAuthenticated);
    console.log('User Role:', user?.role);

    // If authentication is required but user is not authenticated
    if (requireAuth && !isAuthenticated) {
      navigate(redirectTo, { 
        state: { from: location }
      });
      return;
    }

    // If authentication is not required but user is authenticated
    // (e.g., login page when already logged in)
    if (!requireAuth && isAuthenticated && user && user.role) {
      const userRole = user.role;
      const redirectPath = getdefaultRedirect(userRole);
      console.log(`User role: ${userRole} - redirecting to ${redirectPath}`);
      navigate(redirectPath, { replace: true });
      return;
    }

    // If we're on a non-auth page but user is authenticated but role hasn't loaded yet, wait
    if (!requireAuth && isAuthenticated && user && !user.role) {
      console.log('User authenticated but role not loaded yet, waiting...');
      return;
    }

    // Check role-based access if roles are specified
    if (requireAuth && isAuthenticated && allowedRoles && user) {
      const userRole = user.role || 'user';
      if (!allowedRoles.includes(userRole)) {
        navigate('/unauthorized', { replace: true });
        return;
      }
    }
  }, [
    user, 
    isAuthenticated, 
    loading, 
    requireAuth, 
    allowedRoles, 
    navigate, 
    location, 
    redirectTo
  ]);

  // Show loading spinner while checking authentication or loading user role
  if (loading || (isAuthenticated && !user?.role)) {
    return fallback || (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  // If authentication is required but user is not authenticated, don't render children
  if (requireAuth && !isAuthenticated) {
    return null;
  }

  // If authentication is not required but user is authenticated, don't render children
  if (!requireAuth && isAuthenticated) {
    return null;
  }

  // Check role-based access
  if (requireAuth && isAuthenticated && allowedRoles && user) {
    const userRole = user.role || 'user';
    if (!allowedRoles.includes(userRole)) {
      return null;
    }
  }

  return children;
};

export default AuthGuard;