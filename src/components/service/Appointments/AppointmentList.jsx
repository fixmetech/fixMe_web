import React, { useEffect, useState } from 'react';
import { Plus, Search, Filter, Calendar, Clock, Phone, Mail, Trash2, Pencil, Check, X, CheckCircle } from 'lucide-react';
import { useAppointments, useServices } from '../../../hooks/useServiceCenterApi';
import { formatDate, formatTime } from '../../../utils/helpers';
import AppointmentModal from './AppointmentModel';
import CommonPopup, { usePopup } from "../../CommonPopUp";
import { format } from 'date-fns';

// Updated status colors with better visual distinction
const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  Completed: 'bg-green-100 text-green-800 border-green-200',
  Cancelled: 'bg-red-100 text-red-800 border-red-200',
  Rejected: 'bg-gray-100 text-gray-800 border-gray-200'
};

const AppointmentList = () => {
  const { appointments, editAppointment, fetchAppointments, deleteAppointment, changeStatus } = useAppointments();
  const { fetchServiceById } = useServices();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [localAppointments, setLocalAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const { popup, hidePopup, showSuccess, showError, crud } = usePopup();

const loadAppointmentsWithServices = async () => {
      try {
        const response = await fetchAppointments();
        const appointmentsArray = response?.data?.data || [];
  
        // Use Promise.all to fetch all service data in parallel
        const appointmentsWithServices = await Promise.all(
          appointmentsArray.map(async (appt) => {
            try {
              const result = await fetchServiceById(appt.serviceid);
              if (result?.success) {
                return {
                  ...appt,
                  serviceName: result.data.data.serviceName,
                  duration: result.data.data.duration,
                  price: result.data.data.price,
                };
              } else {
                return { ...appt, serviceName: 'Unknown', duration: 0, price: 0 };
              }
            } catch (err) {
              console.error(`Error fetching service for appointment ${appt.id}:`, err);
              return { ...appt, serviceName: 'Unknown', duration: 0, price: 0 };
            }
          })
        );
  
        setLocalAppointments(appointmentsWithServices);
        console.log('Appointments with services:', appointmentsWithServices);
      } catch (error) {
        console.error("Error loading appointments:", error);
      }
    };

    useEffect(() => {
      loadAppointmentsWithServices();
    }, []);
  
  const filteredAppointments = localAppointments.filter((appointment) => {
    const matchesSearch =
      appointment.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.serviceName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openModal = (appointment = null, mode = 'edit') => {
    setSelectedAppointment({ ...appointment, mode });
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedAppointment(null);
    setShowModal(false);
  };

  const handleDelete = async (appointmentId) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      const result = await deleteAppointment(appointmentId);
      if (result.success) {
        crud.deleted("Appointment");
        await fetchAppointments(); // refresh appointments
      } else {
        // alert('Failed to delete appointment: ' + result.error);
        crud.failed("Delete appointment", result.error);
      }
    }
  };

  // Handle status updates
  const handleStatusUpdate = async (appointmentId, newStatus) => {
    setLoading(true);
    try {
      // Find the appointment to update
      const appointmentToUpdate = localAppointments.find(apt => apt.id === appointmentId);

      console.log('appointment', appointmentToUpdate);
      
      if (!appointmentToUpdate) {
        alert('Appointment not found');
        return;
      }      
      
      // Update the appointment with new status
      const updatedAppointment = {
        status: newStatus,
        serviceid: appointmentToUpdate.serviceid,
        customerid: appointmentToUpdate.userid, 
        appointmentid: appointmentToUpdate.id,
        servicecenterid: appointmentToUpdate.servicecenterid
      };

      console.log('up',updatedAppointment);

      const result = await changeStatus(appointmentId, updatedAppointment);
      
      console.log('result0', result);

      if (result.success) {
        // Update local state
        setLocalAppointments(prev => 
          prev.map(apt => 
            apt.id === appointmentId 
              ? { ...apt, status: newStatus }
              : apt
          )
        );
        
        // Show success message
        const statusMessages = {
          'Confirmed': 'Appointment accepted successfully!',
          'Rejected': 'Appointment rejected successfully!',
          'Completed': 'Appointment marked as completed!',
          'Cancelled': 'Appointment cancelled successfully!'
        };
        
        showSuccess(statusMessages[newStatus] || "Appointment updated successfully!");
      } else {
        // alert('Failed to update appointment: ' + (result.error || 'Unknown error'));
        crud.failed("Update appointment", result.error || "Unknown error");
      }
    } catch (error) {
      console.error('Error updating appointment status:', error);
      // alert('Failed to update appointment status');
      showError("Failed to update appointment status");
    } finally {
      setLoading(false);
    }
  };

  // Render action buttons based on appointment status
  const renderActionButtons = (appointment) => {
    const baseButtonClass = "px-3 py-1 text-xs font-medium rounded-md transition-colors flex items-center space-x-1";
    
    switch (appointment.status) {
      case 'Pending':
        return (
          <div className="flex space-x-2">

            {popup.show && (
                <CommonPopup
                  message={popup.message}
                  type={popup.type}
                  onClose={hidePopup}
                  position="top-right"
                />
            )}

            <button
              onClick={() => handleStatusUpdate(appointment.id, 'Confirmed')}
              disabled={loading}
              className={`${baseButtonClass} bg-green-600 hover:bg-green-700 text-white disabled:opacity-50`}
              title="Accept Appointment"
            >
              <Check className="w-3 h-3" />
              <span>Accept</span>
            </button>
            <button
              onClick={() => handleStatusUpdate(appointment.id, 'Rejected')}
              disabled={loading}
              className={`${baseButtonClass} bg-red-600 hover:bg-red-700 text-white disabled:opacity-50`}
              title="Reject Appointment"
            >
              <X className="w-3 h-3" />
              <span>Reject</span>
            </button>
          </div>
        );
      
      case 'Confirmed':
        return (
          <div className="flex space-x-2">
            <button
              onClick={() => handleStatusUpdate(appointment.id, 'Completed')}
              disabled={loading}
              className={`${baseButtonClass} bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50`}
              title="Mark as Completed"
            >
              <CheckCircle className="w-3 h-3" />
              <span>Complete</span>
            </button>
            <button
              onClick={() => handleStatusUpdate(appointment.id, 'Cancelled')}
              disabled={loading}
              className={`${baseButtonClass} bg-gray-600 hover:bg-gray-700 text-white disabled:opacity-50`}
              title="Cancel Appointment"
            >
              <X className="w-3 h-3" />
              <span>Cancel</span>
            </button>
          </div>
        );
      
      case 'Completed':
      case 'Cancelled':
      case 'Rejected':
        return (
          <div className="flex space-x-2">
            <span className="px-3 py-1 text-xs text-gray-500 bg-gray-100 rounded-md">
              No actions available
            </span>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointments</h1>
          <p className="text-gray-600">Manage and track all customer appointments</p>
        </div>
        <button
          onClick={() => openModal(null, 'add')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Appointment</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manage</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{appointment.customerName}</div>
                      <div className="text-sm text-gray-500 flex items-center space-x-4">
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {appointment.phoneNumber || 'N/A'}
                        </span>
                        <span className="flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {appointment.email || 'N/A'}
                        </span>
                      </div>
                      <div className='text-sm text-gray-500 flex items-center space-x-4'>
                          Note : {appointment.notes || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{appointment.serviceName || 'N/A'}</div>
                    <div className="text-sm text-gray-500">{appointment.duration ? `${appointment.duration} minutes` : 'N/A'}</div>
                    <div className="text-sm text-gray-500">{appointment.price ? `Rs. ${appointment.price}` : 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      {console.log('date', appointment.date)}
                      {appointment.date ? formatDate(new Date(appointment.date._seconds * 1000)): 'N/A'}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      {appointment.time ? formatTime(appointment.time) : 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${STATUS_COLORS[appointment.status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                      {appointment.status ? appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) : 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => openModal(appointment, 'edit')} 
                        className="text-blue-600 hover:text-blue-700 font-medium p-1 rounded hover:bg-blue-50 transition-colors" 
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(appointment.id)} 
                        className="text-red-600 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors" 
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {renderActionButtons(appointment)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAppointments.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No appointments found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
      <AppointmentModal 
          appointment={selectedAppointment} 
          onClose={closeModal}
          onRefresh={loadAppointmentsWithServices}  
      />
    )}
      
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-gray-900">Updating appointment...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentList;