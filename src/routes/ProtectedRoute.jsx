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

export default ProtectedRoute;