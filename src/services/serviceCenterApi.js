import { formatDate } from "date-fns";

// ServiceCenter API service for connecting to fixme_server backend
const API_BASE_URL = 'http://localhost:3000/api/service_center';

class ServiceCenterApiService {
  
  constructor() 
  {
    this.baseURL = API_BASE_URL;
    this.headers = {};
  }

  
  // Set service center authentication headers
  setAuth(serviceCenterId, serviceCenterEmail) 
  {
    this.headers['serviceCenterId'] = serviceCenterId;
    this.headers['serviceCenterEmail'] = serviceCenterEmail;
  }

  getBasePath() {
    const id = localStorage.getItem('serviceCenterId');
    if(!id) {
      throw new Error('Service center ID id missing.Please log in again.');
    }
    return `/${id}`;
  }

  // Helper method for API requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const isFormData = options.body instanceof FormData;
    const defaultHeaders = isFormData
    ? this.headers
    : { 'Content-Type': 'application/json', ...this.headers };


    const config = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...(options.headers || {}) // Allow overriding
      }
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
    return this.request(`${this.getBasePath()}/appointment`);
  }

  async editAppointment(id, appointmentData) {
    const serviceCenterId = localStorage.getItem("serviceCenterId");
    
    const payload = {
      ...appointmentData,
      servicecenterid: serviceCenterId, 
    };
  
    return this.request(`${this.getBasePath()}/appointment/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        ...this.headers,
      },
    });
  }

  async changeStatus (id, statusDetails) {
    const serviceCenterId = localStorage.getItem("serviceCenterId");

    const payload = {
      ...statusDetails,
      servicecenterid: serviceCenterId, 
    };

    return this.request(`${this.getBasePath()}/appointment/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        ...this.headers,
      },
    });
  }
  
  async deleteAppointment(id) {
    return this.request(`${this.getBasePath()}/appointment/${id}`, {
      method: 'DELETE' });
  }

  async getAppointmentById(id) {
    return this.request(`${this.getBasePath()}/appointment/${id}`);
  }

  async addAppointment(appointmentData) {
    console.log('as',appointmentData);
    const appointmentDetails = {
      ...appointmentData,
      servicecenterid : localStorage.getItem("serviceCenterId"),
    }
    return this.request(`${this.getBasePath()}/appointment`, {
      method: 'POST',
      body: JSON.stringify(appointmentDetails),
    });
  }

  async getCustomers() {
    return this.request(`${this.getBasePath()}/oldcustomers`);
  }

  // Calendar Tasks
  async addTask(taskData) {
    const taskDetails = {
      ...taskData,
      servicecenterid : localStorage.getItem("serviceCenterId"),
    }
    return this.request(`${this.getBasePath()}/calendar/task`, {
      method: 'POST',
      body: JSON.stringify(taskDetails),
    });
  }

  async deleteTask(id) {
    return this.request(`${this.getBasePath()}/calendar/task/${id}`, {
      method: 'DELETE',
    });
  }

  async editTask(id, taskData) {
    console.log(taskData);
  
    // Destructure `id` out, keep the rest
    const { id:_, ...rest } = taskData;
  
    const payload = {
      ...rest,
      servicecenterid: localStorage.getItem("serviceCenterId"),
    };
  
    console.log('pay', payload);
  
    return this.request(`${this.getBasePath()}/calendar/task/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  }
  
  async getTasks() {
    return this.request(`${this.getBasePath()}/calendar/tasks`);
  }

  async addService(serviceData) {  
    
    const formData = new FormData();
    formData.append("servicecenterid", localStorage.getItem("serviceCenterId"));
    formData.append("serviceName", serviceData.serviceName);
    formData.append("description", serviceData.description);
    formData.append("price", serviceData.price);
    formData.append("duration", serviceData.duration);
    formData.append("serviceCategory", serviceData.serviceCategory);
    formData.append("tags", JSON.stringify(serviceData.tags || [])); // convert array to string
    formData.append("serviceImage", serviceData.images[0]);

    // if (serviceData.images && serviceData.images[0]) {
    //   formData.append("serviceImage", serviceData.images[0]); // append file
    // }
  
    console.log("Sending payload:", formData);
  
    return this.request(`${this.getBasePath()}/service`, {
      method: 'POST',
      body: formData,
    });
  }

  async editService(id, serviceData) {
    // console.log("sirviceid", id);
    const serviceCenterId = localStorage.getItem("serviceCenterId");
  
    const hasNewImage = serviceData.images?.[0] instanceof File;
  
    if (hasNewImage) {
      const formData = new FormData();
      formData.append("serviceName", serviceData.serviceName);
      formData.append("servicecenterid", serviceCenterId);
      formData.append("description", serviceData.description);
      formData.append("price", serviceData.price);
      formData.append("duration", serviceData.duration);
      formData.append("serviceCategory", serviceData.serviceCategory);
      formData.append("tags", JSON.stringify(serviceData.tags));
      formData.append("serviceImage", serviceData.images[0]);
  
      return this.request(`${this.getBasePath()}/service/${id}`, {
        method: "PATCH",
        body: formData,
      });
    } else {
      // JSON payload must also include servicecenterid
      const payload = {
        ...serviceData,
        servicecenterid: serviceCenterId,
      };
      delete payload.images; // remove images array
  
      return this.request(`${this.getBasePath()}/service/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
          ...this.headers,
        },
      });
    }
  }
  
  async getServices() {
    return this.request(`${this.getBasePath()}/service`);
  }

  async getServiceById(id) {
    return this.request(`${this.getBasePath()}/service/${id}`);
  }

  async deleteService(id) {
    return this.request(`${this.getBasePath()}/service/${id}`, {
      method: 'DELETE',
    });
  }

  // Feedback
  async getFeedbacks() {
    return this.request(`${this.getBasePath()}/feedback`);
  }

  async replyFeedback(feedbackid, servicecenterid, customerid, serviceid, appointmentid, replymessage) {
    return this.request(`${this.getBasePath()}/feedback/${feedbackid}`, {
      method: 'PATCH', // or PATCH
      body: JSON.stringify({ replymessage, servicecenterid, customerid, serviceid, appointmentid }),
    });
  }
  
  async deleteFeedback(id) {
    return this.request(`${this.getBasePath()}/feedback/${id}`, {
      method: 'DELETE',
    });
  }

  // Notifications
  async getNotifications() {
    return this.request(`${this.getBasePath()}/notification`);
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

  // Profile Image 
  //upload profile image
  async uploadProfileImage(file)
  {
    const formData = new FormData();
    formData.append("image", file);

    console.log('formdata', formData);

    return this.request(`${this.getBasePath()}/profile/images`,{
      method: "POST",
      body: formData,
    });
  }

  //get profile image
  async getProfileImage()
  {
    return this.request(`${this.getBasePath()}/profile/images`);
  }

  //edit profile image
  async editProfileImage(oldFilePath, newFile) 
  {
    const formatDate = new FormData();
    formatDate.append("image", newFile);
    formatDate.append("oldFilePath", oldFilePath);

    return this.request(`${this.getBasePath()}/profile/images`,{
      method: "PATCH",
      body: formData,
    });
  }

  //delete profile image
  async deleteProfileImage(filePath) 
  {
    return this.request(`${this.getBasePath()}/profile/images`,{
      method: "DELETE",
      body: JSON.stringify({ filePath }),
      headers: {
        "Content-Type": "application/json",
        ...this.headers,
      }
    });
  }

  // Settings
  async getSettings() {
    return this.request(`${this.getBasePath()}/setting`);
  }

  async updateSettings(settingsData) {
    return this.request(`${this.getBasePath()}/setting`, {
      method: 'PATCH',
      body: JSON.stringify(settingsData),
    });
  }
}

// Create and export a singleton instance
const serviceCenterApi = new ServiceCenterApiService();

export default serviceCenterApi;
