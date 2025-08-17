import React, { useEffect, useState } from 'react';
import { Building, Clock, Camera } from 'lucide-react';
import { useProfile } from '../../../hooks/useServiceCenterApi';
import BusinessInfo from './BusinessInfo';
import OperatingHours from './OperatingHours';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('business');

  // Use the custom profile hook
  const { profile: businessData, loading, fetchProfile } = useProfile();
  const [localBusinessData, setLocalBusinessData] = useState(null); // For editing without immediately updating backend

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      const result = await fetchProfile();
      if (result?.success) {
        setLocalBusinessData(result.data);
      }
    };
    loadData();
  }, [fetchProfile]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!localBusinessData) {
    return <div className="p-6">No data available</div>;
  }

  const tabs = [
    { id: 'business', label: 'Business Information', icon: Building },
    { id: 'hours', label: 'Operating Hours', icon: Clock },
    { id: 'photos', label: 'Photos & Gallery', icon: Camera },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'business':
        return (
          <BusinessInfo
            businessData={localBusinessData}
            setBusinessData={setLocalBusinessData}
          />
        );
      case 'hours':
        return (
          <OperatingHours
            businessData={localBusinessData}
            setBusinessData={setLocalBusinessData}
          />
        );
      case 'photos':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Photos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {localBusinessData.photos?.map((photo, index) => (
                <div key={index} className="relative group">
                  <img
                    src={photo}
                    alt={`Business photo ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
                    <button className="opacity-0 group-hover:opacity-100 bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition-opacity">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Upload additional photos of your business</p>
              <p className="text-sm text-gray-500 mb-4">JPG, PNG up to 10MB each</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                Choose Files
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Profile</h1>
        <p className="text-gray-600">Manage your service center information and settings</p>
      </div>

      <div className="mb-6">
        <nav className="flex space-x-8 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {renderTabContent()}
    </div>
  );
};

export default Profile;
