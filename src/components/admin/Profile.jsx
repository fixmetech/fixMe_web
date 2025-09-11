import React, { useState } from 'react';
import { FiEdit } from 'react-icons/fi';
import EditPersonalInfoModal from './EditPersonalInfoModal';
import EditAddressModal from './EditAddressModal';
import useAuth from '../../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  const [showPersonalModal, setShowPersonalModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const [personalInfo, setPersonalInfo] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    dob: user?.dob || '',
    phone: user?.phone || '',
  });

  const [addressInfo, setAddressInfo] = useState({
    country: user?.address?.country || '',
    city: user?.address?.city || '',
    postalCode: user?.address?.postalCode || '',
  });

  return (
    <div className="max-w-5xl mx-auto py-5 px-1">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-5 border-b pb-2">
        My Profile
      </h1>

      {/* 1. Name and Profile Image */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <div className="flex items-center space-x-10">
          <img
            src={user?.avatar || '/default-avatar.png'}
            alt={user?.name || 'User'}
            className="h-24 w-24 rounded-full object-cover border-2 border-gray-300"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{user?.userName || 'Admin'}</h2>
            <p className="text-gray-500">{user?.email || 'No Email'}</p>
            <span className="inline-block mt-1 text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-full capitalize">
              {user?.role || 'User'}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Personal Information */}
      <section className="bg-white p-4 rounded-lg shadow mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-700">Personal Information</h3>
          <button
            onClick={() => setShowPersonalModal(true)}
            className="flex items-center bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
          >
            <FiEdit className="mr-2" />
            Edit
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <div>
            <p className="text-xs text-gray-400">First Name</p>
            <p>{user?.userName || 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Last Name</p>
            <p>{user?.lastName || 'Shamin'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Date of Birth</p>
            <p>{user?.dob || '2002/04/27'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Phone Number</p>
            <p>{user?.phone || '0718476978'}</p>
          </div>
        </div>
      </section>

      {/* 3. Address Section */}
      <section className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-700">Address</h3>
          <button
            onClick={() => setShowAddressModal(true)}
            className="flex items-center bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
          >
            <FiEdit className="mr-2" />
            Edit
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <div>
            <p className="text-xs text-gray-400">Country</p>
            <p>{user?.address?.country || 'Sri Lanka'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">City</p>
            <p>{user?.address?.city || 'Colombo'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Postal Code</p>
            <p>{user?.address?.postalCode || '1073'}</p>
          </div>
        </div>
      </section>

      {/* 🔽 Modals go here - outside sections but inside main container */}
      <EditPersonalInfoModal
        visible={showPersonalModal}
        onClose={() => setShowPersonalModal(false)}
        formData={personalInfo}
        setFormData={setPersonalInfo}
        onSubmit={() => {
          console.log('Personal Info Updated:', personalInfo);
        }}
      />

      <EditAddressModal
        visible={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        formData={addressInfo}
        setFormData={setAddressInfo}
        onSubmit={() => {
          console.log('Address Info Updated:', addressInfo);
        }}
      />
    </div>
  );
};

export default Profile;
