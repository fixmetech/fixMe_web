// ServiceCenter API service for connecting to fixme_server backend
const API_BASE_URL = 'http://localhost:3000/api/service_center';

class ServiceCenterApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.headers = {
      'Content-Type': 'application/json',
    };
    this.serviceCenterId = localStorage.getItem('serviceCenterId');
  }

  getBasePath() {
    return `/${this.serviceCenterId}`;
  }

  // Set service center authentication headers
  setAuth(serviceCenterId, serviceCenterEmail) {
    this.headers['serviceCenterId'] = serviceCenterId;
    this.headers['serviceCenterEmail'] = serviceCenterEmail;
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

  async register(serviceCenterData) {
    return this.request('/register', {
      method: 'POST',
      body: JSON.stringify(serviceCenterData),
    });
  }

  // Dashboard
  async getDashboardData() {
    return this.request(`${this.getBasePath()}/dashboard`);
  }

  // Appointments
  async getAppointments() {
    return this.request(`${this.getBasePath()}/appointments`);
  }

  async updateAppointment(id, appointmentData) {
    return this.request(`${this.getBasePath()}/appointments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(appointmentData),
    });
  }

  async deleteAppointment(id) {
    return this.request(`${this.getBasePath()}/appointments/${id}`, {
      method: 'DELETE' });
  }

  async getAppointmentById(id) {
    return this.request(`${this.getBasePath()}/appointments/${id}`);
  }

  async addAppointment(appointmentData) {
    return this.request(`${this.getBasePath()}/appointments`, {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  }

  // Calendar Tasks
  async addTask(taskData) {
    return this.request(`${this.getBasePath()}/calendar/tasks`, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id) {
    return this.request(`${this.getBasePath()}/calendar/tasks/${id}`, {
      method: 'DELETE',
    });
  }

  async editTask(id, taskData) {
    return this.request(`${this.getBasePath()}/calendar/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(taskData),
    });
  }

  async getTasks() {
    return this.request(`${this.getBasePath()}/calendar/tasks`);
  }

  // Services
  async addService(serviceData) {
    return this.request(`${this.getBasePath()}/services`, {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  }

  async editService(id, serviceData) {
    return this.request(`${this.getBasePath()}/services/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(serviceData),
    });
  }

  async getServices() {
    return this.request(`${this.getBasePath()}/services`);
  }

  async getServiceById(id) {
    return this.request(`${this.getBasePath()}/services/${id}`);
  }

  async deleteService(id) {
    return this.request(`${this.getBasePath()}/services/${id}`, {
      method: 'DELETE',
    });
  }

  // Feedback
  async getFeedbacks() {
    return this.request(`${this.getBasePath()}/feedbacks`);
  }

  async replyFeedback(id, reply) {
    return this.request(`${this.getBasePath()}/feedbacks/${id}/reply`, {
      method: 'POST',
      body: JSON.stringify({ reply }),
    });
  }

  async editReply(id, reply) {
    return this.request(`${this.getBasePath()}/feedbacks/${id}/reply`, {
      method: 'PATCH',
      body: JSON.stringify({ reply }),
    });
  }

  async deleteFeedback(id) {
    return this.request(`${this.getBasePath()}/feedbacks/${id}`, {
      method: 'DELETE',
    });
  }

  // Notifications
  async getNotifications() {
    return this.request(`${this.getBasePath()}/notifications`);
  }

  // Profile
  async getProfile() {
    return this.request(`${this.getBasePath()}/profile`);
  }

  async editProfile(profileData) {
    return this.request(`${this.getBasePath()}/profile`, {
      method: 'PATCH',
      body: JSON.stringify(profileData),
    });
  }

  // Settings
  async getSettings() {
    return this.request(`${this.getBasePath()}/settings`);
  }

  async updateSettings(settingsData) {
    return this.request(`${this.getBasePath()}/settings`, {
      method: 'PATCH',
      body: JSON.stringify(settingsData),
    });
  }
}

// Create and export a singleton instance
const serviceCenterApi = new ServiceCenterApiService();
export default serviceCenterApi;

// Export individual methods for easier imports
export const {
  login,
  register,
  getDashboardData,
  getAppointments,
  updateAppointment,
  deleteAppointment,
  getAppointmentById,
  addAppointment,
  addTask,
  deleteTask,
  editTask,
  getTasks,
  addService,
  editService,
  getServices,
  getServiceById,
  deleteService,
  getFeedbacks,
  replyFeedback,
  editReply,
  deleteFeedback,
  getNotifications,
  getProfile,
  editProfile,
  getSettings,
  updateSettings,
} = serviceCenterApi;
