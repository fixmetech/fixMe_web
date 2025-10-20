import React, { useState, useEffect } from 'react';
import Calendar from './Calendar';
import { Plus } from 'lucide-react';
import { useServices, useCalendar, useAppointments } from '../../../hooks/useServiceCenterApi';
import CommonPopup, { usePopup } from "../../CommonPopUp";

export default function CalendarPage() {
  const [showModal, setShowModal] = useState(false);
  const { popup, hidePopup, crud, confirm, showInfo } = usePopup();

  //hooks
  const { tasks, fetchTasks, addTask, editTask , deleteTask, loading} = useCalendar();
  const { services, fetchServices } = useServices();
  const { fetchAppointments } = useAppointments();

  // merged events
  const [appointments, setAppointments] = useState([]);

  const [calendarEvents, setCalendarEvents] = useState([]);

  // form data
  const [formData, setFormData] = useState({
    serviceName: '',
    customerName: '',
    time: '',
    duration: '',
    date: '',
    status: ''
  });

  useEffect(() => {
    const loadAppointments = async () => {
      const result = await fetchAppointments();
      console.log('goo', result);

      if (result.success) {
        // Map backend fields to match Calendar component
        const mapped = result.data.data.map(item => ({
          id: item.id || item._id,
          type: "appointment",
          serviceName: item.serviceName || item.service_name,
          customerName: item.customerName || item.customer_name,
          date: new Date(item.date).toISOString().split('T')[0],
          time: item.time,
          status: item.status
        }));
        setCalendarEvents(prev => [...prev, ...mapped]);
      }
    };

    const loadTasks = async () => {
      const result = await fetchTasks();
      console.log('tasks', result);
    
      if (result.success && Array.isArray(result.data.data)) {
        const mapped = result.data.data
        .map(item => {
          let dateStr = null;
      
          if (item.date?._seconds) {
            // Firestore timestamp → convert to milliseconds
            dateStr = new Date(item.date._seconds * 1000).toISOString().split("T")[0];
          } else if (item.date) {
            // If it's already a string or Date
            dateStr = new Date(item.date).toISOString().split("T")[0];
          }
      
          return {
            id: item.id || item._id,
            type: "task",
            serviceName: item.serviceName,
            customerName: item.customerName,
            date: dateStr,
            time: item.time || "",
            duration: item.duration || "",
            status: item.status || "Pending"
          };
        })
        .filter(ev => ev.date);
          
        setCalendarEvents(prev => [...prev, ...mapped]);
      }
    };
    
    setCalendarEvents([]);
    loadAppointments();
    fetchServices();
    loadTasks();
  }, []);
  
  const handleAddClick = () => {
    setFormData({
      serviceName: '',
      customerName: '',
      duration:'',
      time: '',
      date: new Date().toISOString().split('T')[0],
      status: ''
    });
    setShowModal(true);
  };

  // Edit a task
const handleEdit = (task) => {
  console.log('task',task);

  setFormData({
    serviceName: task.serviceName,
    customerName: task.customerName,
    time: task.time,
    duration: task.duration,
    date: task.date,
    status: task.status,
    id: task.id
  });
  setShowModal(true); // open modal for editing
};

// Delete a task
const handleDelete = (id) => {
  confirm(
    "Are you sure you want to delete this task?",
    async () => {
      try {
        const response = await deleteTask(id);
        if (response.success) {
          setCalendarEvents(prev => prev.filter(event => event.id !== id));
          crud.deleted("Task");
        } else {
          crud.failed("Delete task", response.message);
        }
      } catch (error) {
        console.error(error);
        crud.failed("Delete task", error.message);
      }
    },
    () => {
      showInfo("Delete cancelled");
    }
  );
};

const handleSave = async () => {
  try {
    if (formData.id) {
      console.log('formdata', formData);
      // EDIT MODE: Update existing task
      const response = await editTask(formData.id, formData); // implement this in your hook/API
      if (response.success) 
      {
        // Update local state
        setCalendarEvents(prev =>
          prev.map(ev => (ev.id === formData.id ? { ...formData, type: "task" } : ev))
        );
        crud.updated("Task");
      } else {
        crud.failed("Update task", response.message);
      }
    } 
    else 
    {
      // ADD MODE: Add new task
      const response = await addTask(formData);
      if (response.success) 
      {
        setCalendarEvents(prev => [...prev, { ...formData, id: response.data.id, type: "task" }]);
        crud.added("Task");
      } 
      else 
      {
        crud.failed("Save task", response.message);
      }
    }

    setShowModal(false);
    setFormData({
      serviceName: '',
      customerName: '',
      time: '',
      duration: '',
      date: '',
      status: '',
      id: undefined
    });
  } 
  catch (error) 
  {
    console.error("Error saving task:", error);
    crud.failed("Save task", error.message);
  }
};
  
  return (
    <div className="relative">

      {/* Popup */}
      {popup.show && (
        <CommonPopup {...popup} onClose={hidePopup} />
      )}

      {/* Add Task Button */}
      <div className="flex justify-end p-1">
        <button
          onClick={handleAddClick}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Calendar Component */}
      <Calendar appointments={calendarEvents} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
      />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-md bg-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold mb-2">Add Appointment</h2>
      
            <label className="block mb-2">
              Service Name
          <select
            value={formData.serviceName}
            onChange={(e) =>
              setFormData({
                ...formData,
                serviceName: e.target.value,
              })
            }
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="">Select Service</option>
            {services.map((s) => (
              <option key={s.id} value={s.serviceName}>
                {s.serviceName} ({s.duration} mins)
              </option>
            ))}
          </select>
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
                min={formData.date === new Date().toISOString().split('T')[0] ? new Date().toTimeString().slice(0,5) : "00:00"}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full mt-1 p-2 border rounded"
              />
            </label>

            <label className="block mb-4">
              Date
              <input
                type="date"
                value={formData.date}
                min={new Date().toISOString().split('T')[0]} // restrict past dates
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
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Completed">Completed</option>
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