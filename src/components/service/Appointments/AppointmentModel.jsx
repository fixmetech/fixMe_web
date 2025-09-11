import React, { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { X, Save } from 'lucide-react';
import { useAppointments, useServices } from '../../../hooks/useServiceCenterApi';
import { formatDate } from '../../../utils/helpers';
import CommonPopup, { usePopup } from '../../CommonPopUp';

const AppointmentModel = ({ appointment, onClose, onRefresh}) => {
  const isAddMode = appointment?.mode === 'add';

  const { editAppointment, addAppointment, oldCustomers, fetchOldCustomers } = useAppointments();
  const { services, fetchServices } = useServices();
  const { popup, hidePopup, showSuccess, showError, crud } = usePopup();

  
  useEffect(() => {
    if (isAddMode) {
      fetchOldCustomers();
    }
    fetchServices();
  }, []);

  console.log('oldcustomer', oldCustomers);

  // Customer type (only used in add mode)
  const [customerType, setCustomerType] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');

  // customer fields
  const [firstName, setFirstName] = useState(
    isAddMode ? '' : appointment?.customerName?.split(' ')[0] || ''
  );
  const [lastName, setLastName] = useState(
    isAddMode ? '' : appointment?.customerName?.split(' ')[1] || ''
  );
  const [customerEmail, setCustomerEmail] = useState(
    isAddMode ? '' : appointment?.email || ''
  );
  const [customerPhone, setCustomerPhone] = useState(
    isAddMode ? '' : appointment?.phoneNumber || ''
  );

  // appointment fields
  const [serviceName, setServiceName] = useState(appointment?.serviceName || '');
  const [duration, setDuration] = useState(appointment?.duration || '');
  const [date, setDate] = useState(appointment?.date || '');
  const [time, setTime] = useState(appointment?.time || '');
  const [status, setStatus] = useState(appointment?.status || 'Pending');
  const [notes, setNotes] = useState(appointment?.notes || '');
  const [serviceId, setServiceId] = useState(appointment?.serviceid || '');

  // handle service selection
  const handleServiceChange = (e) => {
    const selected = services.find((s) => s.serviceName === e.target.value);
    if (selected) {
      setServiceName(selected.serviceName);
      setDuration(selected.duration);
      setServiceId(selected.id);
    }
  };

  // handle save
  const handleSave = async () => {
    let customerData = {};

    if (isAddMode && customerType === 'old') {
      const oldCustomer = oldCustomers.customers?.find((c) => c.id === selectedCustomer);
      if (!oldCustomer) {
        showError("Please select a customer!");
        return;
      }
      customerData = {
        customerName: oldCustomer.customerName,
        email: oldCustomer.email,
        phoneNumber: oldCustomer.phoneNumber,
        userid: oldCustomer.id,
      };
    } else {
      if (!firstName || !lastName || !customerEmail || !customerPhone) {
        showError("Please fill in all customer fields");
        return;
      }
      const userId = isAddMode ? nanoid(20) : appointment.userid;

      customerData = {
        customerName: `${firstName} ${lastName}`,
        email: customerEmail,
        phoneNumber: customerPhone,
        userid: userId,
      };
    }

    const appointmentData = {
      ...customerData,
      serviceName,
      serviceid: serviceId,
      duration: Number(duration),
      date,
      time,
      status,
      notes,
    };

    try {
      if (isAddMode) {
        const result = await addAppointment(appointmentData);
        if (result.success) {
          crud.added("Appointment");
          onRefresh?.();  
          onClose();
        } else {
          crud.failed("Create appointment", result.error);
        }
      } else {
        const result = await editAppointment(appointment.id, appointmentData);
        if (result.success) {
          crud.updated("Appointment");
          onRefresh?.();   
          onClose();
        } else {
          crud.failed("Update appointment", result.error);
        }
      }
    } catch (err) {
      console.error("Save error:", err);
      showError("Something went wrong!");
    }

    onClose();
  };

  if (!appointment) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      {popup.show && (
            <CommonPopup
              message={popup.message}
              type={popup.type}
              onClose={hidePopup}
              position="top-right"
            />
        )}
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">
            {isAddMode ? 'Add Appointment' : 'Edit Appointment'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Add Mode: Customer Type */}
          {isAddMode && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer Type
              </label>
              <select
                value={customerType}
                onChange={(e) => setCustomerType(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Select Type</option>
                <option value="old">Existing Customer</option>
                <option value="new">New Customer</option>
              </select>
            </div>
          )}

          {/* Add Mode: Old Customer */}
          {isAddMode && customerType === 'old' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer
              </label>
              <select
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Choose a customer</option>
                {oldCustomers?.customers?.length > 0 ? (
                  oldCustomers.customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.customerName} - {c.phoneNumber} - {c.email}
                    </option>
                  ))
                ) : (
                  <option value="">No customers found</option>
                )}
              </select>
            </div>
          )}

          {/* Add Mode: New Customer  OR  Edit Mode: Always show customer fields */}
          {((isAddMode && customerType === 'new') || !isAddMode) && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm">Email</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm">Phone</label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Appointment Details */}
          <div>
            <label className="block text-sm font-medium">Service</label>
            <select
              value={serviceName}
              onChange={handleServiceChange}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="">Select Service</option>
              {services.map((s) => (
                <option key={s.id} value={s.serviceName}>
                  {s.serviceName} ({s.duration} mins)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm">Date</label>
              <input
                type="date"
                value={date ? formatDate(date, 'yyyy-MM-dd') : ''}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm">Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              rows="3"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2"
          >
            <Save size={16} /> Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentModel;
