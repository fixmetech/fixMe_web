import React, { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, Save } from 'lucide-react';
import { useAppointments } from '../../../hooks/useAppointments';
import { useServices } from '../../../hooks/useService';
import { formatDate, formatTime } from '../../../utils/helpers';
import { STATUS_COLORS } from '../../../utils/constant';

const AppointmentModal = ({ appointment, onClose }) => {
  const { updateAppointment } = useAppointments();
  const { services } = useServices();
  const [notes, setNotes] = useState(appointment?.notes || '');
  const [status, setStatus] = useState(appointment?.status || 'pending');

  const handleSave = () => {
    if (appointment) {
      updateAppointment(appointment.id, { notes, status });
      onClose();
    }
  };

  if (!appointment) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Appointment Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <User className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600 font-medium">Customer</p>
                  <p className="text-lg font-semibold text-gray-900">{appointment.customerName}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{appointment.customerPhone}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{appointment.customerEmail}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                <FileText className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-600 font-medium">Service</p>
                  <p className="text-lg font-semibold text-gray-900">{appointment.serviceName}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(appointment.date)}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(appointment.time)} ({appointment.duration} minutes)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex items-end">
              <div className="w-full">
                <p className="text-sm font-medium text-gray-700 mb-2">Current Status</p>
                <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${STATUS_COLORS[appointment.status]}`}>
                  {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notes & Updates
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add notes or updates about this appointment..."
            />
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Appointment History</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Created: {formatDate(appointment.createdAt, 'MMM dd, yyyy - h:mm a')}</p>
              <p>Last Updated: {formatDate(appointment.updatedAt, 'MMM dd, yyyy - h:mm a')}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;
