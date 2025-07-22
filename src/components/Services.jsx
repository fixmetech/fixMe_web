import React from 'react';
// remove Lucide icon imports

import trackImg from '../images/track-technicians.jpg';
import requestImg from '../images/request-technician.jpg';

import manageServicesImg from '../images/manage-services.jpg';
import connectCustomersImg from '../images/connect-customers.jpg';
import paymentImg from '../images/payment-management.jpg';

import handleBookingsImg from '../images/handle-bookings.jpg';
import serviceMgmtImg from '../images/service-management.jpg';
import profileMgmtImg from '../images/profile-management.jpg';

const Services = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-gray-50 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-12">
        Our Services
      </h2>

      {/* For Customers */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-blue-600 mb-6">For Customers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Track Technicians */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-blue-50 ring-2 ring-blue-100">
                <img
                  src={trackImg}
                  alt="Track Technicians"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Track Technicians</h4>
            <p className="text-gray-600">
              View real-time availability and location of nearby technicians.
            </p>
          </div>

          {/* Request Technicians */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-blue-50 ring-2 ring-blue-100">
                <img
                  src={requestImg}
                  alt="Request Technicians"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Request Technicians</h4>
            <p className="text-gray-600">
              Send requests and view registered service centers easily.
            </p>
          </div>
        </div>
      </div>

      {/* For Technicians */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-green-600 mb-6">For Technicians</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Manage Services */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-green-50 ring-2 ring-green-100">
                <img
                  src={manageServicesImg}
                  alt="Manage Services"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Manage Services</h4>
            <p className="text-gray-600">
              Accept customer requests and update service status.
            </p>
          </div>

          {/* Connect with Customers */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-green-50 ring-2 ring-green-100">
                <img
                  src={connectCustomersImg}
                  alt="Connect with Customers"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Connect with Customers</h4>
            <p className="text-gray-600">
              Build relationships and grow your client base directly.
            </p>
          </div>

          {/* Payment Management */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-green-50 ring-2 ring-green-100">
                <img
                  src={paymentImg}
                  alt="Payment Management"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Payment Management</h4>
            <p className="text-gray-600">
              Track earnings and manage payments in one place.
            </p>
          </div>
        </div>
      </div>

      {/* For Service Centers */}
      <div>
        <h3 className="text-2xl font-semibold text-purple-600 mb-6">For Service Centers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Handle Bookings */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-purple-50 ring-2 ring-purple-100">
                <img
                  src={handleBookingsImg}
                  alt="Handle Bookings"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Handle Bookings</h4>
            <p className="text-gray-600">
              Manage customer bookings with a smart calendar system.
            </p>
          </div>

          {/* Service Management */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-purple-50 ring-2 ring-purple-100">
                <img
                  src={serviceMgmtImg}
                  alt="Service Management"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Service Management</h4>
            <p className="text-gray-600">
              Keep all services up to date and well organized.
            </p>
          </div>

          {/* Profile Management */}
          <div className="bg-white shadow-md p-6 rounded-xl hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <span className="inline-flex items-center justify-center w-70 h-70 rounded-full bg-purple-50 ring-2 ring-purple-100">
                <img
                  src={profileMgmtImg}
                  alt="Profile Management"
                  className="w-50 h-50 object-contain"
                />
              </span>
            </div>
            <h4 className="text-xl font-medium mb-2">Profile Management</h4>
            <p className="text-gray-600">
              Customize and manage your service center's public profile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
