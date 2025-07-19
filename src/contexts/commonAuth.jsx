// contexts/CommonAuth.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mockData'; // mock user data

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem('role');

    if (role === 'admin') {
      const token = localStorage.getItem('adminToken');
      const adminUser = localStorage.getItem('adminUser');
      if (token && adminUser) {
        try {
          const parsedUser = JSON.parse(adminUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } catch {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
        }
      }
    } else if (role === 'service') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    } else if (role === 'moderator') {
      const token = localStorage.getItem('moderatorToken');
      const moderatorUser = localStorage.getItem('moderatorUser');
      if (token && moderatorUser) {
        try {
          const parsedUser = JSON.parse(moderatorUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } catch {
          localStorage.removeItem('moderatorToken');
          localStorage.removeItem('moderatorUser');
        }
      }
    }

    setLoading(false);
  }, []);

  const login = async ({ email, password, rememberMe }) => {
    const matchedUser = mockUser.find(
      (user) => user.email === email && user.password === password
    );

    if (!matchedUser) {
      return { success: false, error: 'Invalid credentials' };
    }

    const role = matchedUser.role;

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (role === 'admin') {
        const userData = {
          id: 1,
          email,
          name: 'Admin User',
          role: 'admin',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
        };

        const token = 'mock-jwt-token-' + Date.now();

        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminUser', JSON.stringify(userData));
        localStorage.setItem('role', 'admin');
        if (rememberMe) localStorage.setItem('rememberMe', 'true');

        setUser(userData);
        setIsAuthenticated(true);
        logActivity('login', 'Admin logged in');
      } else if (role === 'moderator') {
        const userData = {
          id: 2,
          email,
          name: 'Sarah Wilson',
          role: 'moderator',
          avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
        };

        const token = 'mock-jwt-token-mod-' + Date.now();

        localStorage.setItem('moderatorToken', token);
        localStorage.setItem('moderatorUser', JSON.stringify(userData));
        localStorage.setItem('role', 'moderator');
        if (rememberMe) localStorage.setItem('rememberMe', 'true');

        setUser(userData);
        setIsAuthenticated(true);
        logActivity('login', 'Moderator logged in');
      } else if (role === 'service') {
        localStorage.setItem('user', JSON.stringify(matchedUser));
        localStorage.setItem('role', 'service');
        setUser(matchedUser);
        setIsAuthenticated(true);
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    const role = localStorage.getItem('role');

    if (role === 'admin') {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      localStorage.removeItem('rememberMe');
      logActivity('logout', 'Admin logged out');
    } else if (role === 'moderator') {
      localStorage.removeItem('moderatorToken');
      localStorage.removeItem('moderatorUser');
      localStorage.removeItem('rememberMe');
      logActivity('logout', 'Moderator logged out');
    } else if (role === 'service') {
      localStorage.removeItem('user');
    }

    localStorage.removeItem('role');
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
      ipAddress: '192.168.1.1',
      status: 'success'
    };

    activities.unshift(newActivity);
    if (activities.length > 100) activities.splice(100);
    localStorage.setItem('adminActivities', JSON.stringify(activities));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        loading,
        logActivity
      }}
    >
        
      {children}
    </AuthContext.Provider>
  );
};