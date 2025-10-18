import React, { useEffect, useState } from 'react';
import { Plus, Search, Calendar, Clock, Phone, Mail, Trash2, Pencil } from 'lucide-react';
import { useAppointments } from '../../../hooks/useServiceCenterApi';
import { formatTime } from '../../../utils/helpers';
import AppointmentModal from './AppointmentModel';
import { format } from 'date-fns';
import { usePopup } from '../../CommonPopupProvider';

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  Completed: 'bg-green-100 text-green-800 border-green-200',
  Cancelled: 'bg-red-100 text-red-800 border-red-200',
  Rejected: 'bg-gray-100 text-gray-800 border-gray-200',
};

const STATUS_TRANSITIONS = {
  Pending: ['Confirmed', 'Cancelled'],
  Confirmed: ['Completed', 'Cancelled'],
  Completed: [],
  Cancelled: [],
  Rejected: [],
};

const STATUS_MESSAGES = {
  Confirmed: 'Appointment accepted successfully!',
  Cancelled: 'Appointment cancelled successfully!',
  Completed: 'Appointment marked as completed!',
  Rejected: 'Appointment rejected successfully!',
};

const AppointmentList = () => {
  const { fetchAppointments, deleteAppointment, changeStatus } = useAppointments();
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const popup = usePopup();

  const formatAppointmentDate = (date) => {
    if (!date) return 'N/A';
    try 
    {
      if (date._seconds) return format(new Date(date._seconds * 1000), 'MMM dd, yyyy');
      return format(new Date(date), 'MMM dd, yyyy');
    } 
    catch 
    {
      return 'N/A';
    }
  };

  const loadAppointments = async () => {
    setLoading(true);
    try 
    {
      const response = await fetchAppointments({ page, limit: pageSize });
      const data = response?.data?.data || [];
      const total = response?.data?.total || data.length;
      setAppointments(data);
      setTotalPages(Math.ceil(total / pageSize));
    } 
    catch (error) 
    {
      console.error('Error loading appointments:', error);
      popup.showError('Failed to load appointments!');
    } 
    finally 
    {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [page, pageSize]);

  // Reset page when search or status changes
  useEffect(() => {
    setPage(1);
  }, [searchTerm, statusFilter]);

  const filteredAppointments = appointments.filter((apt) => 
  {
    const matchesSearch =
      apt.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.serviceName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openModal = (appointment = null, mode = 'edit') => {

    if (!appointment && mode === 'add') 
    {
      setSelectedAppointment({ mode });
    } 
    else 
    {
      let dateValue = '';
      
      if (appointment.date?._seconds) 
      {
        dateValue = new Date(appointment.date._seconds * 1000).toISOString().split('T')[0];
      } 
      else if (appointment.date) 
      {
        const d = new Date(appointment.date);
        dateValue = isNaN(d) ? '' : d.toISOString().split('T')[0];
      }
      setSelectedAppointment({ ...appointment, date: dateValue, mode });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedAppointment(null);
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    popup.confirm('Are you sure you want to delete this appointment?', async () => {
      const result = await deleteAppointment(id);
      if (result.success) 
      {
        popup.showSuccess('Appointment deleted successfully!');
        loadAppointments();
      } 
      else 
      {
        popup.showError(result.error || 'Failed to delete appointment!');
      }
    });
  };

  const handleStatusUpdate = async (apt, newStatus) => {

    try {
      const updatedAppointment = {
        status: newStatus,
        serviceid: apt.serviceid,
        customerid: apt.userid,
        appointmentid: apt.id,
        servicecenterid: apt.servicecenterid,
      };

      const result = await changeStatus(apt.id, updatedAppointment);

      if (result.success) 
      {
        setAppointments((prev) =>
          prev.map((a) => (a.id === apt.id ? { ...a, status: newStatus } : a))
        );
        popup.showSuccess(STATUS_MESSAGES[newStatus] || 'Status updated successfully!');
      } 
      else 
      {
        popup.showError(result.error || 'Failed to update appointment status');
      }
    } 
    catch (error) 
    {
      console.error('Error updating appointment status:', error);
      popup.showError('Failed to update appointment status');
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointments</h1>
          <p className="text-gray-500">Manage all customer appointments easily</p>
        </div>
        <button
          onClick={() => openModal(null, 'add')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Appointment
        </button>
      </div>

      {/* Filter/Search */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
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
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="pl-2 pr-2 py-2 border border-gray-300 rounded-lg"
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="pl-2 pr-2 py-2 border border-gray-300 rounded-lg"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-8">Loading appointments...</div>
        ) : filteredAppointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No appointments found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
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
                    Change Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{apt.customerName}</div>
                      <div className="text-gray-500 text-sm flex flex-col space-y-1 mt-1">
                        <span className="flex items-center space-x-1">
                          <Phone className="w-3 h-3" /> <span>{apt.phoneNumber || 'N/A'}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Mail className="w-3 h-3" /> <span>{apt.email || 'N/A'}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{apt.serviceName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-gray-400 mr-1" /> {formatAppointmentDate(apt.date)}
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <Clock className="w-4 h-4 text-gray-400 mr-1" /> {apt.time ? formatTime(apt.time) : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border cursor-default ${
                          STATUS_COLORS[apt.status] || 'bg-gray-100 text-gray-800 border-gray-200'
                        }`}
                      >
                        {apt.status || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-2">
                        {STATUS_TRANSITIONS[apt.status]?.map((nextStatus) => (
                          <button
                            key={nextStatus}
                            onClick={() => handleStatusUpdate(apt, nextStatus)}
                            className={`px-2 py-1 text-xs font-medium rounded-full text-white transition 
                              ${nextStatus === 'Confirmed' ? 'bg-blue-500 hover:bg-blue-600' : ''}
                              ${nextStatus === 'Completed' ? 'bg-green-500 hover:bg-green-600' : ''}
                              ${nextStatus === 'Cancelled' ? 'bg-red-500 hover:bg-red-600' : ''}
                              ${nextStatus === 'Rejected' ? 'bg-gray-500 hover:bg-gray-600' : ''}`}
                          >
                            {nextStatus}
                          </button>
                        ))}
                        {STATUS_TRANSITIONS[apt.status]?.length === 0 && (
                          <span className="text-gray-400 text-xs">No actions</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openModal(apt)}
                          className="text-blue-600 hover:text-blue-700 p-1 rounded hover:bg-blue-50"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(apt.id)}
                          className="text-red-600 hover:text-red-700 p-1 rounded hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-end items-center mt-4 space-x-2">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 py-1 border rounded ${p === page ? 'bg-blue-600 text-white' : ''}`}
                  >
                    {p}
                  </button>
                ))}

                <button
                  onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={page === totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <AppointmentModal appointment={selectedAppointment} onClose={closeModal} onRefresh={loadAppointments} />
      )}
    </div>
  );
};

export default AppointmentList;
