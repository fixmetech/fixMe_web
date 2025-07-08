import { useState, useEffect } from 'react';
import { mockAppointments } from '../data/mockData';
import { generateId } from '../utils/helpers';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading appointments
    setTimeout(() => {
      setAppointments(mockAppointments);
      setLoading(false);
    }, 500);
  }, []);

  const createAppointment = (appointmentData) => {
    const newAppointment = {
      ...appointmentData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setAppointments(prev => [...prev, newAppointment]);
    return newAppointment;
  };

  const updateAppointment = (id, updates) => {
    setAppointments(prev =>
      prev.map(appointment =>
        appointment.id === id
          ? { ...appointment, ...updates, updatedAt: new Date().toISOString() }
          : appointment
      )
    );
  };

  const deleteAppointment = (id) => {
    setAppointments(prev => prev.filter(appointment => appointment.id !== id));
  };

  const getAppointmentsByDate = (date) => {
    return appointments.filter(appointment => appointment.date === date);
  };

  const getAppointmentsByStatus = (status) => {
    return appointments.filter(appointment => appointment.status === status);
  };

  return {
    appointments,
    loading,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentsByDate,
    getAppointmentsByStatus
  };
};
