import React, { useEffect, useState, useRef } from "react";
import {
  Building,
  Camera,
  Save,
  Tag,
  Edit,
  Award,
  Upload,
  Plus,
} from "lucide-react";
import {
  useProfile,
  useProfileImages,
} from "../../../hooks/useServiceCenterApi";
import { usePopup } from "../../CommonPopUp";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("business");
  const [editMode, setEditMode] = useState(false);
  const [businessData, setBusinessData] = useState({});
  const fileInputRef = useRef(null);

  const { showSuccess, showError, confirm, popup } = usePopup();

  const { profile, loading, fetchProfile, editProfile } = useProfile();
  const { images, error, deleteImage, editImage, uploadImage, fetchImages } =
    useProfileImages();

  useEffect(() => {
    fetchProfile(); // fetch from backend
    fetchImages();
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
        popular: businessData.planDetails?.popular ?? false,
      },
      selectedPlan: businessData.selectedPlan || "basic",
      updatedAt: new Date().toISOString(),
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

  const triggerUpload = () => {
    fileInputRef.current.click();
  };

  // 🔹 handle uploads
  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    console.log("file", files);
    if (!files.length) return;

    for (let file of files) {
      const result = await uploadImage(file); // backend call
      if (result) {
        console.log("sucess", result);
      }
    }

    fetchImages(); // refresh list after upload
  };

  const handleDelete = async (filePath) => {
    const results = await deleteImage(filePath);
    console.log(results);
    if(results)
    {
      showSuccess("Image Uploaded Successfully");
      fetchImages(); // refresh
    }
    else
    {
      showError("Image Uploaded Unsuccessfully");
      console.log("error uploading");
    }
    
  };

  // Reusable input field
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

  // Years in Business Dropdown
  const yearsField = () => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Years in Business
      </label>
      <select
        value={businessData.yearsInBusiness || ""}
        onChange={(e) =>
          setBusinessData((prev) => ({
            ...prev,
            yearsInBusiness: e.target.value,
          }))
        }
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
        <h3 className="text-lg font-semibold text-gray-900">
          Business Information
        </h3>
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
            setBusinessData((prev) => ({ ...prev, businessName: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Owner/Manager Name",
          value: businessData.ownerName,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, ownerName: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Email",
          value: businessData.email,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, email: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Phone",
          value: businessData.phone,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, phone: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "Business Type",
          value: businessData.businessType,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, businessType: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "License Number",
          value: businessData.licenseNumber,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, licenseNumber: val })),
          readOnly: !editMode,
        })}
        {yearsField()}
      </div>

      <div className="mt-6">
        {inputField({
          label: "Street Address",
          value: businessData.address,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, address: val })),
          readOnly: !editMode,
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {inputField({
          label: "City",
          value: businessData.city,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, city: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "State",
          value: businessData.state,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, state: val })),
          readOnly: !editMode,
        })}
        {inputField({
          label: "ZIP Code",
          value: businessData.zipCode,
          onChange: (val) =>
            setBusinessData((prev) => ({ ...prev, zipCode: val })),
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
            setBusinessData((prev) => ({
              ...prev,
              description: e.target.value,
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

  const renderPlanDetails = () => (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-md border border-gray-200 p-6 transition-all hover:shadow-lg hover:border-gray-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center">
          <Award className="w-6 h-6 mr-2 text-yellow-500" />
          Plan Details
        </h3>
        {businessData.planDetails?.popular && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold shadow-sm">
            🌟 Popular
          </span>
        )}
      </div>

      {businessData.planDetails ? (
        <div>
          {/* Plan name & price */}
          <div className="flex items-center justify-between">
            <p className="text-xl font-semibold text-gray-800">
              {businessData.planDetails.name}
            </p>
            <p className="text-2xl font-bold text-indigo-600">
              Rs.{businessData.planDetails.price}
            </p>
          </div>

          <p className="text-sm text-gray-500 mt-1">
            Plan ID: {businessData.planDetails.id}
          </p>

          {/* Features */}
          <div className="mt-5">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">
              Included Features:
            </h4>
            <ul className="space-y-2">
              {businessData.planDetails.features?.map((f, i) => (
                <li
                  key={i}
                  className="flex items-center text-gray-700 bg-gray-50 px-3 py-2 rounded-lg shadow-sm"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 italic">No plan details available.</p>
      )}
    </div>
  );

  const renderPhotos = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Business Photos
      </h3>

      {/* hidden input for file upload */}
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        className="hidden"
        onChange={handleUpload}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {images?.length > 0 ? (
          <>
            {images.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo.url}
                  alt={`Business photo ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                {/* // delete button */}
                <button
                  onClick={() => handleDelete(photo.filePath)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600 transition-all duration-300 transform hover:scale-110 opacity-0 group-hover:opacity-100"
                >
                  X
                </button>
              </div>
            ))}

            {/* add more photo */}
            <div
              onClick={triggerUpload}
              className="flex items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400"
            >
              <Plus className="w-8 h-8 text-gray-500" />
            </div>
          </>
        ) : (
          // upload placeholder if no photos yet
          <div
            onClick={triggerUpload}
            className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400"
          >
            <Upload className="w-6 h-6 text-gray-500 mb-2" />
            <span className="text-gray-500">Upload Photo</span>
          </div>
        )}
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Business Profile
        </h1>
        <p className="text-gray-600">
          Manage your service center information and settings
        </p>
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
