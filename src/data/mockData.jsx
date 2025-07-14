import React from 'react';

// Mock user object
export const mockUser = [
  {
    email: 'admin@fixme.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    email: 'moderator@fixme.com',
    password: 'mod123',
    role: 'moderator',
  },
  {
    email: 'service@fixme.com',
    password: 'anything',
    role: 'service',
  }
];


// Mock service center object
export const mockServiceCenter = {
  id: '1',
  businessName: 'Elite Auto Repair Center',
  ownerName: 'John Smith',
  email: 'info@eliteautorepair.com',
  phone: '(555) 123-4567',
  address: '123 Main Street',
  city: 'Downtown',
  state: 'CA',
  zipCode: '90210',
  description:
    'Premier automotive service center providing comprehensive repair and maintenance services with over 20 years of experience.',
  photos: [
    'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4488662/pexels-photo-4488662.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3806248/pexels-photo-3806248.jpeg?auto=compress&cs=tinysrgb&w=400',
  ],
  operatingHours: {
    monday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
    tuesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
    wednesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
    thursday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
    friday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
    saturday: { isOpen: true, openTime: '09:00', closeTime: '16:00' },
    sunday: { isOpen: false, openTime: '09:00', closeTime: '16:00' },
  },
  serviceArea: ['Downtown', 'Midtown', 'Uptown', 'Suburbs'],
};

// Mock services array
export const mockServices = [
  {
    id: '1',
    name: 'Oil Change & Filter',
    description:
      'Complete oil change service with premium synthetic oil and new filter replacement.',
    price: 49.99,
    duration: 30,
    category: 'Automotive',
    tags: ['maintenance', 'oil', 'filter'],
    images: [
      'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=400',
    ],
    isActive: true,
    requiredResources: ['Bay 1', 'Lift'],
  },
  {
    id: '2',
    name: 'Brake Inspection & Service',
    description:
      'Comprehensive brake system inspection including pads, rotors, and fluid check.',
    price: 89.99,
    duration: 60,
    category: 'Automotive',
    tags: ['brakes', 'safety', 'inspection'],
    images: [
      'https://images.pexels.com/photos/4488662/pexels-photo-4488662.jpeg?auto=compress&cs=tinysrgb&w=400',
    ],
    isActive: true,
    requiredResources: ['Bay 2', 'Brake Tools'],
  },
  {
    id: '3',
    name: 'Engine Diagnostic',
    description:
      'Advanced computer diagnostic to identify engine issues and performance problems.',
    price: 129.99,
    duration: 45,
    category: 'Automotive',
    tags: ['diagnostic', 'engine', 'computer'],
    images: [
      'https://images.pexels.com/photos/3806248/pexels-photo-3806248.jpeg?auto=compress&cs=tinysrgb&w=400',
    ],
    isActive: true,
    requiredResources: ['Diagnostic Equipment', 'Technician'],
  },
];

// Helper to format date as YYYY-MM-DD string
const getDateStr = (offsetDays = 0) => {
  const date = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0];
};

// Mock appointments array
export const mockAppointments = [
  {
    id: '1',
    customerId: 'cust1',
    customerName: 'Alice Johnson',
    customerEmail: 'alice@email.com',
    customerPhone: '(555) 234-5678',
    serviceId: '1',
    serviceName: 'Oil Change & Filter',
    date: getDateStr(0), // today
    time: '09:00',
    duration: 30,
    status: 'confirmed',
    notes: 'Customer prefers synthetic oil',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    customerId: 'cust2',
    customerName: 'Bob Wilson',
    customerEmail: 'bob@email.com',
    customerPhone: '(555) 345-6789',
    serviceId: '2',
    serviceName: 'Brake Inspection & Service',
    date: getDateStr(0), // today
    time: '14:00',
    duration: 60,
    status: 'pending',
    notes: 'Customer heard squeaking noise',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    customerId: 'cust3',
    customerName: 'Carol Davis',
    customerEmail: 'carol@email.com',
    customerPhone: '(555) 456-7890',
    serviceId: '3',
    serviceName: 'Engine Diagnostic',
    date: getDateStr(1), // tomorrow
    time: '10:30',
    duration: 45,
    status: 'confirmed',
    notes: 'Check engine light is on',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
