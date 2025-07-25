import React, { useState } from 'react';
import Calendar from './Calendar';
import { Plus } from 'lucide-react';

export default function CalendarPage() {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    serviceName: '',
    customerName: '',
    time: '',
    duration: '',
    date: '',
  });

  const handleAddClick = () => {
    setFormData({
      serviceName: '',
      customerName: '',
      duration:'',
      time: '',
      date: new Date().toISOString().split('T')[0],
    });
    setShowModal(true);
  };

  const handleSave = () => {
    setAppointments([...appointments, { ...formData, id: Date.now() }]);
    setShowModal(false);
  };

  return (
    <div className="relative">
      {/* Add Task Button */}
      <div className="flex justify-end p-4">
        <button
          onClick={handleAddClick}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Calendar Component */}
      <Calendar appointments={appointments} />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-md bg-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Add Appointment</h2>

            <label className="block mb-2">
              Service Name
              <input
                type="text"
                value={formData.serviceName}
                onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-2">
              Customer Name
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-2">
              Time
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-4">
              Date
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-4">
              Duration
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-4">
                Status
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full mt-1 p-2 border rounded"
                >
                  <option value="">Select status</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
            </label>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}