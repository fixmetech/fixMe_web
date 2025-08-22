import React, { useEffect, useState } from "react";
import { Building, Camera, Save, Tag, Edit, Award } from "lucide-react";
import { useProfile } from "../../../hooks/useServiceCenterApi";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("business");
  const [editMode, setEditMode] = useState(false);
  const [businessData, setBusinessData] = useState({});

  const { profile, loading, fetchProfile, updateProfile, setProfile } = useProfile();

  useEffect(()=>{
    fetchProfile();
    if (profile?.data) {
      setBusinessData(profile.data); // set businessData once profile fetch completes
    }
  },[]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  const tabs = [
    { id: "business", label: "Business Information", icon: Building },
    { id: "photos", label: "Photos & Gallery", icon: Camera },
    { id: "plans", label: "Plan Details", icon: Tag },
  ];

  const handleSave = async () => {
    const result = await updateProfile(businessData);
    if (result?.success) {
      alert("Business information updated successfully!");
      setEditMode(false);
      fetchProfile(); // refresh from backend
    } else {
      alert("Failed to update profile");
    }
  };

  // Reusable field
  const inputField = ({ label, value, onChange, readOnly = false }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type="text"
        value={value || ""}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          readOnly ? "bg-gray-100 cursor-not-allowed" : "border-gray-300"
        }`}
      />
    </div>
  );

  // Business Info Tab
  const renderBusinessInfo = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
        {editMode ? (
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
        ) : (
          <button
            onClick={() => setEditMode(true)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inputField({
          label: "Business Name",
          value: businessData.businessName,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, businessName: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Owner/Manager Name",
          value: businessData.ownerName,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, ownerName: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Email",
          value: businessData.email,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, email: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Phone",
          value: businessData.phone,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, phone: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Business Type",
          value: businessData.businessType,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, businessType: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "License Number",
          value: businessData.licenseNumber,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, licenseNumber: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Years in Business",
          value: businessData.yearsInBusiness,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, yearsInBusiness: val },
            })),
          readOnly: !editMode,
        })}
      </div>

      <div className="mt-6">
        {inputField({
          label: "Street Address",
          value: businessData.address,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, address: val },
            })),
          readOnly: !editMode,
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {inputField({
          label: "City",
          value: businessData.city,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, city: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "State",
          value: businessData.state,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, state: val },
            })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "ZIP Code",
          value: businessData.zipCode,
          onChange: (val) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, zipCode: val },
            })),
          readOnly: !editMode,
        })}
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Description
        </label>
        <textarea
          value={businessData.description || ""}
          readOnly={!editMode}
          onChange={(e) =>
            setProfile((prev) => ({
              ...prev,
              data: { ...prev.data, description: e.target.value },
            }))
          }
          rows="4"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            !editMode ? "bg-gray-100 cursor-not-allowed" : "border-gray-300"
          }`}
        />
      </div>
    </div>
  );

  // Plan Details Tab
  const renderPlanDetails = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h3>
      {businessData.planDetails ? (
        <div>
          <p className="text-xl font-bold flex items-center">
            <Award className="w-5 h-5 mr-2 text-yellow-500" />
            {businessData.planDetails.name} - ${businessData.planDetails.price}
          </p>
          <p className="text-gray-600 mb-2">
            Plan ID: {businessData.planDetails.id}
          </p>
          {businessData.planDetails.popular && (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
              Popular
            </span>
          )}
          <ul className="mt-4 list-disc list-inside space-y-1">
            {businessData.planDetails.features?.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No plan details available.</p>
      )}
    </div>
  );

  const renderPhotos = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Photos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {businessData.photos?.map((photo, index) => (
          <div key={index} className="relative group">
            <img
              src={photo}
              alt={`Business photo ${index + 1}`}
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "business":
        return renderBusinessInfo();
      case "plans":
        return renderPlanDetails();
      case "photos":
        return renderPhotos();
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
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
