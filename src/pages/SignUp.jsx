import React, { useState } from 'react';
import { Mail, Lock, Phone, MapPin, Building2, RefreshCcw } from 'lucide-react';
import Image from '../images/service center.png';

function SignUp() {
  const [type, setType] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const serviceOptions = [
    'Oil Change',
    'Battery Replacement',
    'Tire Repair',
    'Brake Service',
    'Engine Diagnosis',
    'Car Wash',
    'Paint Job',
  ];

  const [selectedServices, setSelectedServices] = useState([]);
  const [showOther, setShowOther] = useState(false);
  const [otherService, setOtherService] = useState('');

  const handleServiceChange = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalServices = [...selectedServices];
    if (showOther && otherService.trim()) {
      finalServices.push(otherService.trim());
    }
    console.log('Form Submitted:', { ...formData, services: finalServices });
    alert('Signup successful!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-3">
        {/* Image Side */}
        <div className="hidden md:flex items-center justify-center bg-blue-100 p-6">
          <img src={Image} alt="Service Center" className="w-full max-w-xs object-contain" />
        </div>

        {/* Form Side */}
        <div className="md:col-span-2 p-6 space-y-6">
          {/* Top Header */}
          <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              {type === 'home' ? 'Home Service Sign Up' : 'Vehicle Service Sign Up'}
            </h2>
            <button
              onClick={() => setType(type === 'home' ? 'vehicle' : 'home')}
              className="text-sm text-blue-600 hover:underline flex items-center gap-1"
            >
              <RefreshCcw className="w-4 h-4" />
              Switch to {type === 'home' ? 'Vehicle' : 'Home'} Service
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Center Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Confirm Password (Conditional) */}
            {formData.password && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-2 border  border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Services Offered */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Services Offered</label>
              <div className="flex flex-col space-y-2 max-h-40 overflow-y-auto pr-2 border-gray-200 border p-3 rounded-lg bg-gray-50">
                {serviceOptions.map((service) => (
                  <label key={service} className="text-sm text-gray-700 flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service)}
                      onChange={() => handleServiceChange(service)}
                    />
                    <span>{service}</span>
                  </label>
                ))}
                {/* Other Option */}
                <label className="text-sm text-gray-700 flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={showOther}
                    onChange={() => setShowOther(!showOther)}
                  />
                  <span>Other</span>
                </label>
                {showOther && (
                  <input
                    type="text"
                    value={otherService}
                    onChange={(e) => setOtherService(e.target.value)}
                    placeholder="Enter other service"
                    className="mt-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
