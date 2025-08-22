import React, { useEffect, useState } from 'react';
import { Plus, Search, Filter, Calendar, Clock, Phone, Mail, Trash2, Pencil } from 'lucide-react';
import { useAppointments, useServices } from '../../../hooks/useServiceCenterApi';
import { STATUS_COLORS } from '../../../utils/constant';
import { formatDate, formatTime } from '../../../utils/helpers';
import AppointmentModal from './AppointmentModel';

const AppointmentList = () => {
  const { appointments, editAppointment, fetchAppointments, deleteAppointment } = useAppointments();
  const { fetchServiceById, service } = useServices();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [localAppointments, setLocalAppointments] = useState([]);

  useEffect(() => {
    const loadAppointmentsWithServices = async () => {
      try {
        const response = await fetchAppointments();
        console.log("Appointments fetched:", response);
  
        // get the actual appointments array
        const appointmentsArray = response?.data?.data || [];
  
        const appointmentsWithServices = await Promise.all(
          appointmentsArray.map(async (appt) => {
            try {
              const result = await fetchServiceById(appt.serviceid);

              let normalizedDate = null;

              if (appt.date?.toDate) {
                normalizedDate = appt.date.toDate(); // Firestore Timestamp
              } 
              else if (typeof appt.date === "string") 
              {
                 const cleaned = appt.date.replace(" at",  "");
                 
                const parsed = new Date(cleaned);
                normalizedDate = isNaN(parsed) ? null : parsed;
              }

              if (result?.success) {
                return {
                  ...appt,
                  date: normalizedDate,
                  serviceName: result.data.data.serviceName,
                  duration: result.data.data.duration,
                  price: result.data.data.price,
                };
              }
            } catch (err) {
              console.error("Error fetching service for appointment:", err);
            }
            return appt; // fallback
          })
        );
  
        setLocalAppointments(appointmentsWithServices);
      } catch (error) {
        console.error("Error loading appointments:", error);
      }
    };
  
    loadAppointmentsWithServices();
  }, []);
  
  const filteredAppointments = localAppointments.filter((appointment) => {
    const matchesSearch =
      appointment.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.serviceName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openModal = (appointment = null, mode = 'edit') => {
    setSelectedAppointment({ ...appointment, mode});
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedAppointment(null);
    setShowModal(false);
  };

  const handleDelete = async (appointmentId) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      const result = await deleteAppointment(appointmentId);
      console.log('delte',result);
      if (result.success) 
      {
        await fetchAppointments(); // refresh appointments
      } 
        else 
      {
        alert('Failed to delete appointment: ' + result.error);
      }
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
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
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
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
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {appointment.customerName}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center space-x-4">
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {appointment.phoneNumber}
                        </span>
                        <span className="flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {appointment.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {appointment.serviceName}
                    </div>
                    <div className="text-sm text-gray-500">
                      {appointment.duration} minutes
                    </div>
                    <div className="text-sm text-gray-500">
                     Rs. {appointment.price} 
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      {formatDate(appointment.date)}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      {formatTime(appointment.time)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${STATUS_COLORS[appointment.status]}`}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(appointment, 'edit')}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                        title='Edit'
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(appointment.id)}
                        className="text-red-600 hover:text-red-700"
                        title='Delete'
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
        />
      )}
    </div>
  );
};

export default AppointmentList;
