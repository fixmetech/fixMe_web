import React, { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, Save } from 'lucide-react';
import { useAppointments } from '../../../hooks/useServiceCenterApi';
import { useServices } from '../../../hooks/useServiceCenterApi';
import { formatDate, formatTime } from '../../../utils/helpers';
import { STATUS_COLORS } from '../../../utils/constant';

const AppointmentModel = ({ appointment, onClose }) => {
  const isAddMode = appointment?.mode === 'add';
  const { updateAppointment, createAppointment } = useAppointments();
  const { services } = useServices();

  const [customerName, setCustomerName] = useState(appointment?.customerName || '');
  const [customerEmail, setCustomerEmail] = useState(appointment?.customerEmail || '');
  const [customerPhone, setCustomerPhone] = useState(appointment?.customerPhone || '');
  const [serviceName, setServiceName] = useState(appointment?.serviceName || '');
  const [duration, setDuration] = useState(appointment?.duration || '');
  const [date, setDate] = useState(appointment?.date || '');
  const [time, setTime] = useState(appointment?.time || '');
  const [status, setStatus] = useState(appointment?.status || 'pending');
  const [notes, setNotes] = useState(appointment?.notes || '');

  const handleSave = () => {
    const appointmentData = {
      customerName,
      customerEmail,
      customerPhone,
      serviceName,
      duration,
      date,
      time,
      status,
      notes,
    };

    if (isAddMode) {
      createAppointment(appointmentData);
    } else {
      updateAppointment(appointment.id, { notes, status });
    }
    onClose();
  };

  if (!appointment) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm  flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            {isAddMode ? 'Add New Appointment' : 'Appointment Details'}
          </h2>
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
              {/* Customer Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                {isAddMode ? (
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Customer Name"
                  />
                ) : (
                  <p className="text-lg font-semibold text-gray-900">{customerName}</p>
                )}
              </div>

              {/* Phone & Email */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  {isAddMode ? (
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                      placeholder="Phone Number"
                    />
                  ) : (
                    <span className="text-gray-600">{customerPhone}</span>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  {isAddMode ? (
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                      placeholder="Email"
                    />
                  ) : (
                    <span className="text-gray-600">{customerEmail}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {/* Service Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service
                </label>
                {isAddMode ? (
                  <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="">Select a Service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-lg font-semibold text-gray-900">{serviceName}</p>
                )}
              </div>

              {/* Date & Time */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                  </label>
                  {isAddMode ? (
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-600">{formatDate(date)}</span>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time
                  </label>
                  {isAddMode ? (
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-600">{formatTime(time)}</span>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration (mins)
                  </label>
                  {isAddMode ? (
                    <input
                      type="number"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg"
                      placeholder="30"
                    />
                  ) : (
                    <span className="text-gray-600">{duration} minutes</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {!isAddMode && (
              <div className="flex items-end">
                <div className="w-full">
                  <p className="text-sm font-medium text-gray-700 mb-1">Current Status</p>
                  <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${STATUS_COLORS[appointment.status]}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes & Updates
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="Add notes or updates..."
            />
          </div>

          {/* History */}
          {!isAddMode && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Appointment History</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Created: {formatDate(appointment.createdAt, 'MMM dd, yyyy - h:mm a')}</p>
                <p>Last Updated: {formatDate(appointment.updatedAt, 'MMM dd, yyyy - h:mm a')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer buttons */}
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
            <span>{isAddMode ? 'Add Appointment' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModel;
