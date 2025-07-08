import { useState, useEffect } from 'react';
import { mockServices } from '../data/mockData';
import { generateId } from '../utils/helpers';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading services
    setTimeout(() => {
      setServices(mockServices);
      setLoading(false);
    }, 500);
  }, []);

  const createService = (serviceData) => {
    const newService = {
      ...serviceData,
      id: generateId()
    };

    setServices(prev => [...prev, newService]);
    return newService;
  };

  const updateService = (id, updates) => {
    setServices(prev =>
      prev.map(service =>
        service.id === id ? { ...service, ...updates } : service
      )
    );
  };

  const deleteService = (id) => {
    setServices(prev => prev.filter(service => service.id !== id));
  };

  const getActiveServices = () => {
    return services.filter(service => service.isActive);
  };

  const getServicesByCategory = (category) => {
    return services.filter(service => service.category === category);
  };

  return {
    services,
    loading,
    createService,
    updateService,
    deleteService,
    getActiveServices,
    getServicesByCategory
  };
};
