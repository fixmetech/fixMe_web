import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('adminToken');
    const userData = localStorage.getItem('adminUser');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication - in real app, this would be an API call
      if (credentials.email === 'admin@fixme.com' && credentials.password === 'admin123') {
        const userData = {
          id: 1,
          email: 'admin@fixme.com',
          name: 'Admin User',
          role: 'super_admin',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
        };
        
        const token = 'mock-jwt-token-' + Date.now();
        
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminUser', JSON.stringify(userData));
        
        if (credentials.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        setUser(userData);
        setIsAuthenticated(true);
        
        // Log activity
        logActivity('login', 'User logged in successfully');
        
        return { success: true };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('rememberMe');
    
    logActivity('logout', 'User logged out');
    
    setUser(null);
    setIsAuthenticated(false);
  };

  const logActivity = (action, description) => {
    const activities = JSON.parse(localStorage.getItem('adminActivities') || '[]');
    const newActivity = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      user: user?.email || 'Unknown',
      action,
      description,
      ipAddress: '192.168.1.1', // Mock IP
      status: 'success'
    };
    
    activities.unshift(newActivity);
    // Keep only last 100 activities
    if (activities.length > 100) {
      activities.splice(100);
    }
    
    localStorage.setItem('adminActivities', JSON.stringify(activities));
  };

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    logActivity
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};