import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit, Trash2, DollarSign, Clock, Tag } from 'lucide-react';
import { useServices } from '../../../hooks/useServiceCenterApi';
import { formatCurrency } from '../../../utils/helpers';
import ServiceModal from './ServiceModal';
import defaultserviceImage from '../../../images/serviecenter.jpg';
import CommonPopup, { usePopup } from "../../CommonPopUp";

const ServiceList = () => {
  const { services,fetchServices, loading, error, deleteService } = useServices();
  const { popup, hidePopup, crud, confirm, showInfo } = usePopup();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Fetch services n component mount
  useEffect(() => {
   fetchServices();
  }, []);

  const serice = services;

  const categories = Array.from(new Set(services.map(service => service.serviceCategory)));

  const filteredServices = services.filter(service => {
    const matchesSearch =
      service.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || service.serviceCategory === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const openModal = (service = null) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedService(null);
    setShowModal(false);
  };

  const handleDelete = async (serviceId) => {
    confirm(
      "Are you sure you want to delete this service?",
      async () => {
        try {
          const response = await deleteService(serviceId);
          if (response.success) {
            await fetchServices(); 
            crud.deleted("Service");
          } else {
            crud.failed("Delete service", response.message);
          }
        } catch (error) {
          console.error(error);
          crud.failed("Delete service", error.message);
        }
      },
      () => {
        showInfo("Delete cancelled");
      }
    );
  };
  
  return (
    <div className="p-6">
       {/* Popup */}
       {popup.show && (
        <CommonPopup {...popup} onClose={hidePopup} />
      )}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Services</h1>
            <p className="text-gray-600">Manage your service offerings and pricing</p>
          </div>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Service</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
           <img
              src={service.image ? service.image : defaultserviceImage}
              className="w-full h-48 object-cover"
          />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                  {service.serviceName}
                </h3>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => openModal(service)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {service.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">Rs. {service.price}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration} minutes</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Tag className="w-4 h-4" />
                  <span>{service.serviceCategory}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {service.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {service.tags.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{service.tags.length - 2}
                    </span>
                  )}
                </div>

                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full ${service.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="ml-2 text-xs text-gray-600">
                    {service.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No services found matching your criteria.</p>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Create your first service
          </button>
        </div>
      )}

      {showModal && (
        <ServiceModal
          service={selectedService}
          onClose={closeModal}
          onSave = {fetchServices}
        />
      )}
    </div>
  );
};

export default ServiceList;
