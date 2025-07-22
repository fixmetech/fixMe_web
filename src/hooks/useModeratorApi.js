import { useState, useEffect, useCallback } from 'react';
import moderatorApi from '../services/moderatorApi';

// Custom hook for moderator API operations
export const useModeratorApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Generic API call wrapper
  const apiCall = useCallback(async (apiFunction, ...args) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiFunction(...args);
      setLoading(false);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  return {
    loading,
    error,
    apiCall,
    clearError: () => setError(null),
  };
};

// Hook for moderator authentication
export const useModeratorAuth = () => {
  const [moderator, setModerator] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { loading, error, apiCall, clearError } = useModeratorApi();

  useEffect(() => {
    // Check if moderator is already authenticated
    const storedModerator = localStorage.getItem('moderator');
    const moderatorId = localStorage.getItem('moderatorId');
    const moderatorEmail = localStorage.getItem('moderatorEmail');

    if (storedModerator && moderatorId && moderatorEmail) {
      setModerator(JSON.parse(storedModerator));
      setIsAuthenticated(true);
      moderatorApi.setAuth(moderatorId, moderatorEmail);
    }
  }, []);

  const login = async (email, password) => {
    const result = await apiCall(moderatorApi.login, email, password);
    
    if (result.success) {
      const { moderator: moderatorData, moderatorId } = result.data;
      
      // Store authentication data
      localStorage.setItem('moderator', JSON.stringify(moderatorData));
      localStorage.setItem('moderatorId', moderatorId);
      localStorage.setItem('moderatorEmail', email);
      
      // Set API auth headers
      moderatorApi.setAuth(moderatorId, email);
      
      // Update state
      setModerator(moderatorData);
      setIsAuthenticated(true);
    }
    
    return result;
  };

  const logout = () => {
    localStorage.removeItem('moderator');
    localStorage.removeItem('moderatorId');
    localStorage.removeItem('moderatorEmail');
    
    setModerator(null);
    setIsAuthenticated(false);
    clearError();
  };

  return {
    moderator,
    isAuthenticated,
    login,
    logout,
    loading,
    error,
    clearError,
  };
};

// Hook for registration management
export const useRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const { loading, error, apiCall } = useModeratorApi();

  const fetchRegistrations = async () => {
    const result = await apiCall(moderatorApi.getAllRegistrations);
    if (result.success) {
      setRegistrations(result.data);
      setPendingCount(result.data.filter(r => r.status === 'pending').length);
    }
    return result;
  };

  const fetchPendingRegistrations = async () => {
    const result = await apiCall(moderatorApi.getPendingRegistrations);
    if (result.success) {
      const pendingRegs = result.data;
      setRegistrations(prev => {
        // Update only pending registrations
        const nonPending = prev.filter(r => r.status !== 'pending');
        return [...nonPending, ...pendingRegs];
      });
      setPendingCount(pendingRegs.length);
    }
    return result;
  };

  const reviewRegistration = async (registrationId, decision, reason = null, badgeType = null) => {
    const result = await apiCall(moderatorApi.reviewRegistration, registrationId, decision, reason, badgeType);
    if (result.success) {
      // Update local state
      setRegistrations(prev => 
        prev.map(reg => 
          reg.id === registrationId 
            ? { ...reg, status: decision, reviewedAt: new Date().toISOString() }
            : reg
        )
      );
      setPendingCount(prev => prev - 1);
    }
    return result;
  };

  const getDocumentUrl = async (registrationId, documentType) => {
    return await apiCall(moderatorApi.getDocumentUrl, registrationId, documentType);
  };

  return {
    registrations,
    pendingCount,
    loading,
    error,
    fetchRegistrations,
    fetchPendingRegistrations,
    reviewRegistration,
    getDocumentUrl,
  };
};

// Hook for technician management
export const useTechnicians = () => {
  const [technicians, setTechnicians] = useState([]);
  const [technicianStats, setTechnicianStats] = useState({
    total: 0,
    active: 0,
    suspended: 0,
    probation: 0,
  });
  const { loading, error, apiCall } = useModeratorApi();

  const fetchTechnicians = async () => {
    const result = await apiCall(moderatorApi.getAllTechnicians);
    if (result.success) {
      setTechnicians(result.data);
      
      // Calculate stats
      const stats = {
        total: result.data.length,
        active: result.data.filter(t => t.status === 'active').length,
        suspended: result.data.filter(t => t.status === 'suspended').length,
        probation: result.data.filter(t => t.status === 'probation').length,
      };
      setTechnicianStats(stats);
    }
    return result;
  };

  const updateTechnicianStatus = async (technicianId, status, reason = null) => {
    const result = await apiCall(moderatorApi.updateTechnicianStatus, technicianId, status, reason);
    if (result.success) {
      // Update local state
      setTechnicians(prev => 
        prev.map(tech => 
          tech.id === technicianId 
            ? { ...tech, status, updatedAt: new Date().toISOString() }
            : tech
        )
      );
      
      // Recalculate stats
      await fetchTechnicians();
    }
    return result;
  };

  const updateTechnicianBadge = async (technicianId, badgeType) => {
    const result = await apiCall(moderatorApi.updateTechnicianBadge, technicianId, badgeType);
    if (result.success) {
      // Update local state
      setTechnicians(prev => 
        prev.map(tech => 
          tech.id === technicianId 
            ? { ...tech, badgeType, updatedAt: new Date().toISOString() }
            : tech
        )
      );
    }
    return result;
  };

  const getTechnicianHistory = async (technicianId) => {
    return await apiCall(moderatorApi.getTechnicianHistory, technicianId);
  };

  return {
    technicians,
    technicianStats,
    loading,
    error,
    fetchTechnicians,
    updateTechnicianStatus,
    updateTechnicianBadge,
    getTechnicianHistory,
  };
};

// Hook for dashboard data
export const useDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    stats: {},
    recentActivity: [],
  });
  const { loading, error, apiCall } = useModeratorApi();

  const fetchDashboardData = async () => {
    const [statsResult, activityResult] = await Promise.all([
      apiCall(moderatorApi.getDashboardStats),
      apiCall(moderatorApi.getRecentActivity),
    ]);

    if (statsResult.success && activityResult.success) {
      setDashboardData({
        stats: statsResult.data,
        recentActivity: activityResult.data,
      });
    }

    return {
      success: statsResult.success && activityResult.success,
      error: statsResult.error || activityResult.error,
    };
  };

  return {
    dashboardData,
    loading,
    error,
    fetchDashboardData,
  };
};

// Hook for notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { loading, error, apiCall } = useModeratorApi();

  const fetchNotifications = async () => {
    const result = await apiCall(moderatorApi.getNotifications);
    if (result.success) {
      setNotifications(result.data);
      setUnreadCount(result.data.filter(n => !n.read).length);
    }
    return result;
  };

  const markAsRead = async (notificationId) => {
    const result = await apiCall(moderatorApi.markNotificationRead, notificationId);
    if (result.success) {
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId 
            ? { ...notif, read: true }
            : notif
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    return result;
  };

  const sendNotification = async (technicianId, notificationData) => {
    return await apiCall(moderatorApi.sendNotification, technicianId, notificationData);
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    sendNotification,
  };
};

// Hook for interview management
export const useInterviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [upcomingInterviews, setUpcomingInterviews] = useState([]);
  const { loading, error, apiCall } = useModeratorApi();

  const fetchInterviews = async () => {
    const result = await apiCall(moderatorApi.getInterviews);
    if (result.success) {
      setInterviews(result.data);
      
      // Filter upcoming interviews
      const now = new Date();
      const upcoming = result.data.filter(interview => {
        const interviewDate = new Date(`${interview.date}T${interview.timeSlot}`);
        return interviewDate > now && interview.status === 'scheduled';
      });
      setUpcomingInterviews(upcoming);
    }
    return result;
  };

  const scheduleInterview = async (interviewData) => {
    const result = await apiCall(moderatorApi.scheduleInterview, interviewData);
    if (result.success) {
      // Add to local state
      setInterviews(prev => [...prev, result.data]);
      
      // Update upcoming if it's in the future
      const now = new Date();
      const interviewDate = new Date(`${interviewData.date}T${interviewData.timeSlot}`);
      if (interviewDate > now) {
        setUpcomingInterviews(prev => [...prev, result.data]);
      }
    }
    return result;
  };

  const updateInterviewStatus = async (interviewId, status, notes = null) => {
    const result = await apiCall(moderatorApi.updateInterviewStatus, interviewId, status, notes);
    if (result.success) {
      // Update local state
      setInterviews(prev => 
        prev.map(interview => 
          interview.id === interviewId 
            ? { ...interview, status, notes, updatedAt: new Date().toISOString() }
            : interview
        )
      );
      
      // Remove from upcoming if completed/cancelled
      if (status === 'completed' || status === 'cancelled') {
        setUpcomingInterviews(prev => prev.filter(interview => interview.id !== interviewId));
      }
    }
    return result;
  };

  const getInterviewHistory = async (registrationId) => {
    return await apiCall(moderatorApi.getInterviewHistory, registrationId);
  };

  return {
    interviews,
    upcomingInterviews,
    loading,
    error,
    fetchInterviews,
    scheduleInterview,
    updateInterviewStatus,
    getInterviewHistory,
  };
};