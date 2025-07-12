import { format, parseISO, isToday, isThisWeek } from 'date-fns';

// Format a date to a readable string
export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

// Format a time string like "14:30" into "2:30 PM"
export const formatTime = (time) => {
  return format(parseISO(`2000-01-01T${time}`), 'h:mm a');
};

// Check if a given date is today
export const isAppointmentToday = (date) => {
  return isToday(parseISO(date));
};

// Check if a given date falls within the current week
export const isAppointmentThisWeek = (date) => {
  return isThisWeek(parseISO(date));
};

// Generate a short random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Format a number into USD currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Get first two initials of a name (e.g., "John Doe" → "JD")
export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Basic email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// US phone number validation in format "(123) 456-7890"
export const validatePhone = (phone) => {
  const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
  return phoneRegex.test(phone);
};
