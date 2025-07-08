// Appointment status options
export const APPOINTMENT_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  };
  
  // Predefined service categories
  export const SERVICE_CATEGORIES = [
    'Automotive',
    'Home Services',
    'Beauty & Wellness',
    'Pet Services',
    'Electronics',
    'Health & Medical',
    'Other'
  ];
  
  // Business hours time slots in 30-minute intervals
  export const BUSINESS_HOURS = [
    '06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
    '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
    '22:00'
  ];
  
  // Tailwind CSS classes for status background and text colors (used in UI badges/tags)
  export const STATUS_COLORS = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200'
  };
  
  // Tailwind CSS classes for status badges (solid background colors)
  export const STATUS_BADGE_COLORS = {
    pending: 'bg-yellow-500',
    confirmed: 'bg-blue-500',
    completed: 'bg-green-500',
    cancelled: 'bg-red-500'
  };
  