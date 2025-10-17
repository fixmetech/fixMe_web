// Complaint API service for connecting to fixme_server backend
const API_BASE_URL = 'http://localhost:3000/api/complaints';

class ComplaintApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  // Set authentication headers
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
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('Complaint API request failed:', error);
      throw error;
    }
  }

  // Test connection
  async testConnection() {
    try {
      return await this.request('/test');
    } catch (error) {
      console.error('Connection test failed:', error);
      return { success: false, message: error.message };
    }
  }

  // Get all complaints with optional filters
  async getComplaints(filters = {}) {
    const params = new URLSearchParams();
    
    // Add filters as query parameters
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all') {
        params.append(key, filters[key]);
      }
    });

    const queryString = params.toString();
    const endpoint = queryString ? `/?${queryString}` : '/';
    
    return this.request(endpoint);
  }

  // Get complaint by ID
  async getComplaintById(complaintId) {
    return this.request(`/${complaintId}`);
  }

  // Create new complaint (mainly used by mobile app, but could be useful for testing)
  async createComplaint(complaintData) {
    return this.request('/', {
      method: 'POST',
      body: JSON.stringify(complaintData),
    });
  }

  // Update complaint status
  async updateComplaintStatus(complaintId, status, notes = '') {
    return this.request(`/${complaintId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, notes }),
    });
  }

  // Resolve complaint
  async resolveComplaint(complaintId, resolution) {
    const {
      action,
      refundAmount = 0,
      notes = '',
      technicianAction = '',
      resolvedBy = ''
    } = resolution;

    return this.request(`/${complaintId}/resolve`, {
      method: 'PATCH',
      body: JSON.stringify({
        action,
        refundAmount,
        notes,
        technicianAction,
        resolvedBy
      }),
    });
  }

  // Get complaint statistics
  async getComplaintStats() {
    return this.request('/stats');
  }

  // Get complaints for a specific customer
  async getCustomerComplaints(customerId) {
    return this.request(`/customer/${customerId}`);
  }

  // Upload evidence (for file upload endpoints)
  async uploadEvidence(complaintId, files) {
    const formData = new FormData();
    
    if (Array.isArray(files)) {
      files.forEach((file, index) => {
        formData.append('evidence', file);
      });
    } else {
      formData.append('evidence', files);
    }

    // Remove Content-Type header to let browser set it with boundary
    const headers = { ...this.headers };
    delete headers['Content-Type'];

    return fetch(`${this.baseURL}/${complaintId}/evidence`, {
      method: 'POST',
      headers,
      body: formData,
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }
      return data;
    });
  }

  // Helper methods for filtering and sorting
  getValidStatuses() {
    return ['pending', 'investigating', 'resolved', 'rejected'];
  }

  getValidSeverities() {
    return ['low', 'medium', 'high', 'urgent'];
  }

  getValidCategories() {
    return ['service_quality', 'behavior', 'billing', 'technical_issue', 'other'];
  }

  // Format date for display
  formatDate(dateString) {
    if (!dateString) return 'N/A';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return dateString;
    }
  }

  // Get status display properties
  getStatusConfig(status) {
    switch (status) {
      case 'pending':
        return {
          label: 'Pending',
          color: 'text-yellow-600 bg-yellow-100 border-yellow-200',
          icon: 'Clock'
        };
      case 'investigating':
        return {
          label: 'Under Investigation',
          color: 'text-blue-600 bg-blue-100 border-blue-200',
          icon: 'Search'
        };
      case 'resolved':
        return {
          label: 'Resolved',
          color: 'text-green-600 bg-green-100 border-green-200',
          icon: 'CheckCircle'
        };
      case 'rejected':
        return {
          label: 'Rejected',
          color: 'text-red-600 bg-red-100 border-red-200',
          icon: 'XCircle'
        };
      default:
        return {
          label: status || 'Unknown',
          color: 'text-gray-600 bg-gray-100 border-gray-200',
          icon: 'AlertTriangle'
        };
    }
  }

  // Get severity display properties
  getSeverityConfig(severity) {
    switch (severity) {
      case 'low':
        return {
          label: 'Low',
          color: 'text-blue-600 bg-blue-100',
          priority: 1
        };
      case 'medium':
        return {
          label: 'Medium',
          color: 'text-yellow-600 bg-yellow-100',
          priority: 2
        };
      case 'high':
        return {
          label: 'High',
          color: 'text-red-600 bg-red-100',
          priority: 3
        };
      case 'urgent':
        return {
          label: 'Urgent',
          color: 'text-red-800 bg-red-200',
          priority: 4
        };
      default:
        return {
          label: severity || 'Unknown',
          color: 'text-gray-600 bg-gray-100',
          priority: 0
        };
    }
  }
}

// Create and export a singleton instance
const complaintApi = new ComplaintApiService();
export default complaintApi;

// Export individual methods for easier imports
export const {
  testConnection,
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaintStatus,
  resolveComplaint,
  getComplaintStats,
  getCustomerComplaints,
  uploadEvidence,
  getValidStatuses,
  getValidSeverities,
  getValidCategories,
  formatDate,
  getStatusConfig,
  getSeverityConfig,
} = complaintApi;
