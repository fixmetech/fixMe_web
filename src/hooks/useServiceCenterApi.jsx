// Hook File: useServiceCenter.js

import { useState, useEffect, useCallback } from 'react';
import serviceCenterApi from '../services/serviceCenterApi';
import { parseISO, format } from "date-fns";

// Custom API hook
export const useServiceCenterApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
    clearError: () => setError(null) 
  };
};

// Authentication hook
export const useServiceCenterAuth = () => {
  const [serviceCenter, setServiceCenter] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { loading, error, apiCall, clearError } = useServiceCenterApi();

  useEffect(() => {
    const stored = localStorage.getItem('serviceCenter');
    const id = localStorage.getItem('serviceCenterId');
    const email = localStorage.getItem('serviceCenterEmail');

    if (stored && id && email) {
      setServiceCenter(JSON.parse(stored));
      setIsAuthenticated(true);
      serviceCenterApi.setAuth(id, email);
    }
  }, []);

  const login = async (email, password) => {
    const result = await apiCall(serviceCenterApi.login, email, password);

    if (result.success) {
      const { serviceCenter: serviceCenterData, serviceCenterId } = result.data;

      localStorage.setItem('serviceCenter', JSON.stringify(data));
      localStorage.setItem('serviceCenterId', serviceCenterId);
      localStorage.setItem('serviceCenterEmail', email);

      serviceCenterApi.setAuth(serviceCenterId, email);

      setServiceCenter(serviceCenterData);
      setIsAuthenticated(true);
    }

    return result;
  };

  const logout = () => {
    localStorage.removeItem('serviceCenter');
    localStorage.removeItem('serviceCenterId');
    localStorage.removeItem('serviceCenterEmail');

    setServiceCenter(null);
    setIsAuthenticated(false);
    clearError();
  };

  return { 
    serviceCenter, 
    isAuthenticated, 
    login, 
    logout, 
    loading, 
    error, 
    clearError 
  };
};

// Dashboard hook
export const useServiceCenterDashboard = () => {
  const [dashboard, setDashboard] = useState({});
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchDashboard = async () => {
    const result = await apiCall(serviceCenterApi.getDashboardData);
    if (result.success) {
      setDashboard(result.data);
    }
    return result;
  };

  return { dashboard, loading, error, fetchDashboard };
};

// Services management hook
export const useServices = () => {
  const [services, setServices] = useState([]);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchServices = async () => {
    try {
      const result = await apiCall(serviceCenterApi.getServices.bind(serviceCenterApi));
      console.log(result);
      if(result.success)
      {
        setServices(result.data.data);  // if you want to update state
      }
    } catch (err) {
      console.error("Failed to fetch services:", err);
    }
  };

  const fetchServiceById = async (id) => {
    if(!id) {
      console.log("Missing serviceId");
      return null;
    }
    try {
      const result = await apiCall(serviceCenterApi.getServiceById.bind(serviceCenterApi), id);
      console.log(result);
      if(result.success)
      {
        // setService(result.data.data);
        return result;
      } 
    } catch (err) {
      console.error("Failed to fetch service: ", err);
    }
  };

  const addService = async (service) => apiCall(serviceCenterApi.addService.bind(serviceCenterApi), service);

  const editService = async (id, data) => apiCall(serviceCenterApi.editService.bind(serviceCenterApi), id, data);

  const deleteService = async (id) => apiCall(serviceCenterApi.deleteService.bind(serviceCenterApi), id);

  return { services, loading, error, fetchServices, fetchServiceById, addService, editService, deleteService };
};

//service center image control hooks

export const useProfileImages = () => {
  const [images, setImages] = useState([]);
  const {loading, error, apiCall} = useServiceCenterApi();

  const fetchImages = async() => {
    const result = await apiCall(serviceCenterApi.getProfileImage.bind(serviceCenterApi));
    if (result.success) setImages(result.data.images);
    return result;
  };

  const uploadImage = async(file) => {
    console.log('file', file);
    const result = await apiCall(serviceCenterApi.uploadProfileImage.bind(serviceCenterApi, file));
    console.log('result', result);
    if(result.success) {
      setImages(prev => [...prev, { url: result.data.url }]);
    }
    return result;
  }

  const editImage = async(oldFilePath, newFile) => {
    const result = await apiCall(serviceCenterApi.editProfileImage.bind(serviceCenterApi, newFile));
    if(result.success)
    {
      setImages(prev => {
        prev.map(img => img.filePath === oldFilePath ? { url: result.data.url } : img)
      });
    }
    return result;
  };

  const deleteImage = async (filePath) => {
    const result = await apiCall(serviceCenterApi.deleteProfileImage.bind(serviceCenterApi), filePath);
    if (result.success) 
    {
      setImages(prev => prev.filter(img => img.filePath !== filePath));
    }
    return result;
  }

  return {images, loading, error, deleteImage, editImage, uploadImage, fetchImages };
}

// Calendar management hook
export const useCalendar = () => {
  const [tasks, setTasks] = useState([]);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchTasks = async () => {
    const result = await apiCall(serviceCenterApi.getTasks.bind(serviceCenterApi));
    console.log("hhh", result);
    if (result.success) setTasks(result.data);
    return result;
  };

  const addTask = async (task) => apiCall(serviceCenterApi.addTask.bind(serviceCenterApi), task);
  const editTask = async (id, task) => apiCall(serviceCenterApi.editTask.bind(serviceCenterApi), id, task);
  const deleteTask = async (id) => apiCall(serviceCenterApi.deleteTask.bind(serviceCenterApi), id);

  return { tasks, loading, error, fetchTasks, addTask, editTask, deleteTask };
};

// Profile management hook
export const useProfile = () => {
  const [profile, setProfile] = useState(null);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchProfile = async () => {
    const result = await apiCall(serviceCenterApi.getProfile.bind(serviceCenterApi));

    if (result.success)
    {
      setProfile(result.data);
      return { success: true, data: result.data };
    }

    return result;
  };

  const editProfile = async (data) => apiCall(serviceCenterApi.editProfile.bind(serviceCenterApi), data);

  return { profile, loading, error, fetchProfile, editProfile };
};

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [oldCustomers, setOldCustomers] = useState([]);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchAppointments = async () => {
    const result = await apiCall(serviceCenterApi.getAppointments.bind(serviceCenterApi));
    if (result.success) setAppointments(result.data.data);
    console.log(result);
    return result;
  };

  const fetchOldCustomers = async () => {
    const result = await apiCall(serviceCenterApi.getCustomers.bind(serviceCenterApi));
    if (result.success) setOldCustomers(result.data);
  };

  const addAppointment = async (appointment) => apiCall(serviceCenterApi.addAppointment.bind(serviceCenterApi), appointment);
  const editAppointment = async (id, appointment) => apiCall(serviceCenterApi.editAppointment.bind(serviceCenterApi), id, appointment);
  const changeStatus = async (id, statusDetails) => apiCall(serviceCenterApi.changeStatus.bind(serviceCenterApi),id, statusDetails);
  const deleteAppointment = async(id) => apiCall(serviceCenterApi.deleteAppointment.bind(serviceCenterApi),id);

 // Calculate the total revenue
 const fetchTotalRevenue = async () => 
 {
  try {
    // Fetch all valid appointments
    const appointmentResponse = await fetchAppointments();
    const validAppointments = appointmentResponse?.data?.data || [];

    console.log("Valid appointments:", validAppointments);

    if (!Array.isArray(validAppointments) || validAppointments.length === 0) {
      console.log(" No appointments found, returning 0.");
      return 0;
    }

    // Get all unique service IDs from appointments
    const serviceIds = [...new Set(validAppointments.map(app => app.serviceid).filter(Boolean))];
    console.log("Unique service IDs:", serviceIds);

    // Fetch all related service data from Firestore/DB
    const serviceResults = await Promise.all(
      serviceIds.map(id =>
        apiCall(serviceCenterApi.getServiceById.bind(serviceCenterApi), id)
      )
    );

    // Create a map of serviceId → price
    const servicePriceMap = new Map();
    serviceResults.forEach((res, index) => {
      const serviceId = serviceIds[index];
      const price = Number(res?.data?.data?.price || 0);
      servicePriceMap.set(serviceId, price);
    });

    console.log("Service Price Map:", Object.fromEntries(servicePriceMap));

    // Calculate total revenue
    const totalRevenue = validAppointments.reduce((acc, app) => {
      const price = servicePriceMap.get(app.serviceid) || 0;
      return acc + price;
    }, 0);

    console.log("Total Revenue:", totalRevenue);
    return totalRevenue;
  } catch (err) {
    console.error(" Error calculating total revenue:", err);
    return 0;
  }
};

  // --- Derived values ---
  const todayAppointments = appointments.filter(app => {
    // console.log('app.date', app.date);
    if (!app.date) return false;
    try {
      const appointmentDate = typeof app.date === "string" ? parseISO(app.date) : new Date(app.date);
      const todayStr = format(new Date(), "yyyy-MM-dd");
      const appointmentStr = format(appointmentDate, "yyyy-MM-dd");
  
      return todayStr === appointmentStr;
      } catch {
      return false;
    }
  });

  const customers = (() => {
    try {
      // Filter out invalid appointments
      const validAppointments = appointments.filter(app => app.userid );
  
      // Use a Set to get distinct uids
      const uniqueCustomerUids = new Set(validAppointments.map(app => app.userid));
  
      // Map uids back to appointment/customer objects (optional)
      const uniqueCustomers = validAppointments.filter(
        (app, index, self) => app.userid && [...uniqueCustomerUids].indexOf(app.userid) === index
      );
  
      return uniqueCustomers; // array of unique customers
    } catch (err) {
      console.error("Error while getting unique customers:", err);
      return [];
    }
  })();
  
  const customerCount = customers.length;
  
  console.log("Distinct customers:", customers);
  console.log("Customer count:", customerCount);  

  const pendingAppointments = appointments.filter(
    app => app.status?.toLowerCase() === "pending"
  );

  const todayTotalCount = todayAppointments.length;

  console.log('to,',todayTotalCount);

  const todayPendingCount = todayAppointments.filter(
    app => app.status?.toLowerCase() === "pending"
  ).length;

  return {
    appointments,
    oldCustomers,
    customerCount,
    loading,
    error,
    fetchAppointments,
    fetchOldCustomers,
    todayAppointments,
    pendingAppointments,
    todayTotalCount,
    todayPendingCount,
    editAppointment,
    addAppointment,
    deleteAppointment,
    changeStatus,
    fetchTotalRevenue
  };
};


// Notification management hook
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchNotifications = async () => {
    const result = await apiCall(serviceCenterApi.getNotifications);
    if (result.success) setNotifications(result.data);
    return result;
  };

  return { notifications, loading, error, fetchNotifications };
};

// Feedback management hook
export const useFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchFeedbacks = async () => {
    const result = await apiCall(serviceCenterApi.getFeedbacks.bind(serviceCenterApi));
    console.log('res', result);
    if (result.success) setFeedbacks(result.data.data);
    return result;
  };

  const replyFeedback = async (feedbackid, servicecenterid, customerid, serviceid, appointmentid, replymessage) =>
  apiCall(serviceCenterApi.replyFeedback.bind(serviceCenterApi), feedbackid, servicecenterid, customerid, serviceid, appointmentid, replymessage);

  const deleteFeedback = async (id) => apiCall(serviceCenterApi.deleteFeedback.bind(serviceCenterApi), id);

  return { feedbacks, loading, error, fetchFeedbacks, replyFeedback, deleteFeedback };
};

// Settings management hook
export const useSettings = () => {
  const [settings, setSettings] = useState({});
  const { loading, error, apiCall } = useServiceCenterApi();

  const fetchSettings = async () => {
    const result = await apiCall(serviceCenterApi.getSettings);
    if (result.success) setSettings(result.data);
    return result;
  };

  const updateSettings = async (data) => apiCall(serviceCenterApi.updateSettings, data);

  return { settings, loading, error, fetchSettings, updateSettings };
};
