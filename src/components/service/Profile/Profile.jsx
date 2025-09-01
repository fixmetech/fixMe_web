import React, { useEffect, useState } from "react";
import { Building, Camera, Save, Tag, Edit, Award } from "lucide-react";
import { useProfile } from "../../../hooks/useServiceCenterApi";
import { usePopup } from '../../CommonPopUp';
import CommonPopup from '../../CommonPopUp';

const Profile = () => {
  const [activeTab, setActiveTab] = useState("business");
  const [editMode, setEditMode] = useState(false);
  const [businessData, setBusinessData] = useState({});

  const { popup, hidePopup, crud } = usePopup();

  const { profile, loading, fetchProfile, editProfile } = useProfile();

  useEffect(() => {
    fetchProfile(); // fetch from backend
  }, []);

  useEffect(() => {
    if (profile?.data) {
      setBusinessData(profile.data);
      console.log("Fetched profile data:", profile.data);
    }
  }, [profile]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  const tabs = [
    { id: "business", label: "Business Information", icon: Building },
    { id: "photos", label: "Photos & Gallery", icon: Camera },
    { id: "plans", label: "Plan Details", icon: Tag },
  ];

  const handleSave = async () => {
    const payload = {
      businessName: businessData.businessName,
      ownerName: businessData.ownerName,
      email: businessData.email,
      phone: businessData.phone,
      address: businessData.address,
      city: businessData.city,
      state: businessData.state,
      zipCode: businessData.zipCode,
      businessType: businessData.businessType,
      licenseNumber: businessData.licenseNumber,
      yearsInBusiness: businessData.yearsInBusiness,
      description: businessData.description,
      password: businessData.password,
      confirmPassword: businessData.confirmPassword,
      agreeToFees: true,
      agreeToTerms: true,
      createdAt: (() => {
        if (!businessData.createdAt) return new Date().toISOString();
        if (businessData.createdAt._seconds) {
          return new Date(businessData.createdAt._seconds * 1000).toISOString();
        }
        if (!isNaN(Date.parse(businessData.createdAt))) {
          return new Date(businessData.createdAt).toISOString();
        }
        return new Date().toISOString();
      })(),
      planDetails: {
        id: businessData.planDetails?.id || "basic",
        name: businessData.planDetails?.name || "Basic",
        price: businessData.planDetails?.price || 0,
        features: businessData.planDetails?.features || [],
        popular: businessData.planDetails?.popular ?? false
      },
      selectedPlan: businessData.selectedPlan || "basic",
      updatedAt: new Date().toISOString()
    };
  
    const result = await editProfile(payload);
    console.log("re", result);
  
    if (result?.success) {
      setEditMode(false);
      crud.saved("Profile Details");
      fetchProfile();
    } else {
      crud.failed("Profile Details");
    }
  };
  
  

  // Reusable input field
  const inputField = ({ label, value, onChange, readOnly = false }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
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

  // Years in Business Dropdown
  const yearsField = () => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Years in Business</label>
      <select
        value={businessData.yearsInBusiness || ""}
        onChange={(e) => setBusinessData(prev => ({ ...prev, yearsInBusiness: e.target.value }))}
        disabled={!editMode}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          !editMode ? "bg-gray-100 cursor-not-allowed" : "border-gray-300"
        }`}
      >
        <option value="">Select years</option>
        <option value="0-1">0-1</option>
        <option value="1-3">1-3</option>
        <option value="3-5">3-5</option>
        <option value="5+">5+</option>
      </select>
    </div>
  );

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
        {inputField({ label: "Business Name", value: businessData.businessName, onChange: val => setBusinessData(prev => ({ ...prev, businessName: val })), readOnly: !editMode })}
        {inputField({ label: "Owner/Manager Name", value: businessData.ownerName, onChange: val => setBusinessData(prev => ({ ...prev, ownerName: val })), readOnly: !editMode })}
        {inputField({ label: "Email", value: businessData.email, onChange: val => setBusinessData(prev => ({ ...prev, email: val })), readOnly: !editMode })}
        {inputField({ label: "Phone", value: businessData.phone, onChange: val => setBusinessData(prev => ({ ...prev, phone: val })), readOnly: !editMode })}
        {inputField({ label: "Business Type", value: businessData.businessType, onChange: val => setBusinessData(prev => ({ ...prev, businessType: val })), readOnly: !editMode })}
        {inputField({ label: "License Number", value: businessData.licenseNumber, onChange: val => setBusinessData(prev => ({ ...prev, licenseNumber: val })), readOnly: !editMode })}
        {yearsField()}
      </div>

      <div className="mt-6">
        {inputField({ label: "Street Address", value: businessData.address, onChange: val => setBusinessData(prev => ({ ...prev, address: val })), readOnly: !editMode })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {inputField({ label: "City", value: businessData.city, onChange: val => setBusinessData(prev => ({ ...prev, city: val })), readOnly: !editMode })}
        {inputField({ label: "State", value: businessData.state, onChange: val => setBusinessData(prev => ({ ...prev, state: val })), readOnly: !editMode })}
        {inputField({ label: "ZIP Code", value: businessData.zipCode, onChange: val => setBusinessData(prev => ({ ...prev, zipCode: val })), readOnly: !editMode })}
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Business Description</label>
        <textarea
          value={businessData.description || ""}
          readOnly={!editMode}
          onChange={e => setBusinessData(prev => ({ ...prev, description: e.target.value }))}
          rows="4"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            !editMode ? "bg-gray-100 cursor-not-allowed" : "border-gray-300"
          }`}
        />
      </div>
    </div>
  );

  const renderPlanDetails = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h3>
      {businessData.planDetails ? (
        <div>
          <p className="text-xl font-bold flex items-center">
            <Award className="w-5 h-5 mr-2 text-yellow-500" />
            {businessData.planDetails.name} - ${businessData.planDetails.price}
          </p>
          <p className="text-gray-600 mb-2">Plan ID: {businessData.planDetails.id}</p>
          {businessData.planDetails.popular && (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">Popular</span>
          )}
          <ul className="mt-4 list-disc list-inside space-y-1">
            {businessData.planDetails.features?.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>
      ) : <p>No plan details available.</p>}
    </div>
  );

  const renderPhotos = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Photos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {businessData.photos?.map((photo, index) => (
          <div key={index} className="relative group">
            <img src={photo} alt={`Business photo ${index + 1}`} className="w-full h-48 object-cover rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "business": return renderBusinessInfo();
      case "plans": return renderPlanDetails();
      case "photos": return renderPhotos();
      default: return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Profile</h1>
        <p className="text-gray-600">Manage your service center information and settings</p>
      </div>

      {/* popup message */}
      {popup.show && (
        <CommonPopup
          message={popup.message}
          type={popup.type}
          onClose={hidePopup}
        />
      )}

      <div className="mb-6">
        <nav className="flex space-x-8 border-b border-gray-200">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
