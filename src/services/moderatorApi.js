// Moderator API service for connecting to fixme_server backend
const API_BASE_URL = 'http://localhost:3000/api/moderators';

class ModeratorApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  // Set moderator authentication headers
  setAuth(moderatorId, moderatorEmail) {
    this.headers['moderatorId'] = moderatorId;
    this.headers['moderatorEmail'] = moderatorEmail;
  }

  // Helper method for API requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.headers,
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        throw new Error(`Server returned ${response.status}: ${text.substring(0, 100)}...`);
      }
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(email, password) {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(moderatorData) {
    return this.request('/register', {
      method: 'POST',
      body: JSON.stringify(moderatorData),
    });
  }

  // Dashboard
  async getDashboardStats() {
    return this.request('/dashboard/stats');
  }

  async getRecentActivity() {
    return this.request('/dashboard/activity');
  }

  // Registration Management
  async getPendingRegistrations() {
    return this.request('/registrations/pending');
  }

  async getAllRegistrations() {
    return this.request('/registrations');
  }

  async getRegistration(registrationId) {
    return this.request(`/registrations/${registrationId}`);
  }

  async reviewRegistration(registrationId, status, reason = null, badgeType = null) {
    const payload = {
      status: status, // 'approved' or 'rejected'
    };

    if (status === 'approved') {
      payload.badgeType = badgeType;
    } else if (status === 'rejected') {
      payload.rejectionReason = reason;
    }

    if (reason) {
      payload.moderatorComments = reason;
    }

    return this.request(`/registrations/${registrationId}/review`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  }

  // Document Management
  async getDocumentUrl(registrationId, documentType) {
    return this.request(`/documents/${registrationId}/${documentType}`);
  }

  // Technician Management
  async getAllTechnicians(page = 1, limit = 50, filters = {}) {
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });
    return this.request(`/technicians?${queryParams}`);
  }

  async getTechnician(technicianId) {
    return this.request(`/technicians/${technicianId}`);
  }

  async updateTechnicianStatus(technicianId, status, reason = null) {
    const body = { status };
    if (reason && reason.trim()) {
      body.moderatorComments = reason;
    }
    
    return this.request(`/technicians/${technicianId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  async promoteTechnician(technicianId, badgeType = 'experience') {
    return this.request(`/technicians/${technicianId}/promote`, {
      method: 'PATCH',
      body: JSON.stringify({ badgeType }),
    });
  }

  async updateTechnicianBadge(technicianId, badgeType) {
    return this.request(`/technicians/${technicianId}/badge`, {
      method: 'PATCH',
      body: JSON.stringify({ badgeType }),
    });
  }

  async getTechnicianHistory(technicianId) {
    return this.request(`/technicians/${technicianId}/history`);
  }

  // Notifications
  async getNotifications() {
    return this.request('/notifications');
  }

  async markNotificationRead(notificationId) {
    return this.request(`/notifications/${notificationId}/read`, {
      method: 'PATCH',
    });
  }

  async sendNotification(technicianId, notificationData) {
    return this.request(`/notifications/send`, {
      method: 'POST',
      body: JSON.stringify({ technicianId, ...notificationData }),
    });
  }

  // Interview Management
  async scheduleInterview(interviewData) {
    return this.request('/interviews/schedule', {
      method: 'POST',
      body: JSON.stringify(interviewData),
    });
  }

  async getInterviews() {
    return this.request('/interviews');
  }

  async updateInterviewStatus(interviewId, status, notes = null) {
    return this.request(`/interviews/${interviewId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, notes }),
    });
  }

  async getInterviewHistory(registrationId) {
    return this.request(`/interviews/registration/${registrationId}`);
  }
}

// Create and export a singleton instance
const moderatorApi = new ModeratorApiService();
export default moderatorApi;

// Export individual methods for easier imports
export const {
  login,
  register,
  getDashboardStats,
  getRecentActivity,
  getPendingRegistrations,
  getAllRegistrations,
  getRegistration,
  reviewRegistration,
  getDocumentUrl,
  getAllTechnicians,
  getTechnician,
  updateTechnicianStatus,
  promoteTechnician,
  updateTechnicianBadge,
  getTechnicianHistory,
  getNotifications,
  markNotificationRead,
  sendNotification,
} = moderatorApi;
