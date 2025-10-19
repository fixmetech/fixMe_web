import React from "react";
import { Building, MapPin, Phone, Mail, FileText, Save } from "lucide-react";

const BusinessInfo = ({ businessData, setBusinessData }) => {
  const handleSave = () => {
    console.log("Saving business information:", businessData);
    alert("Business information saved successfully!");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Business Information
        </h3>
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            <Building className="w-4 h-4 inline mr-1" />
            Business Name *
          </label>
          <input
            id="businessName"
            type="text"
            value={businessData.businessName}
            onChange={(e) =>
              setBusinessData({ ...businessData, businessName: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="ownerName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Owner/Manager Name *
          </label>
          <input
            id="ownerName"
            type="text"
            value={businessData.ownerName}
            onChange={(e) =>
              setBusinessData({ ...businessData, ownerName: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            <Mail className="w-4 h-4 inline mr-1" />
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={businessData.email}
            onChange={(e) =>
              setBusinessData({ ...businessData, email: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            <Phone className="w-4 h-4 inline mr-1" />
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={businessData.phone}
            onChange={(e) =>
              setBusinessData({ ...businessData, phone: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="address"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          <MapPin className="w-4 h-4 inline mr-1" />
          Street Address *
        </label>
        <input
          id="address"
          type="text"
          value={businessData.address}
          onChange={(e) =>
            setBusinessData({ ...businessData, address: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div>
          <label
            htmlFor="city"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            City *
          </label>
          <input
            id="city"
            type="text"
            value={businessData.city}
            onChange={(e) =>
              setBusinessData({ ...businessData, city: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="state"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            State *
          </label>
          <input
            id="state"
            type="text"
            value={businessData.state}
            onChange={(e) =>
              setBusinessData({ ...businessData, state: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="zipCode"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            ZIP Code *
          </label>
          <input
            id="zipCode"
            type="text"
            value={businessData.zipCode}
            onChange={(e) =>
              setBusinessData({ ...businessData, zipCode: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          <FileText className="w-4 h-4 inline mr-1" />
          Business Description
        </label>
        <textarea
          id="description"
          value={businessData.description}
          onChange={(e) =>
            setBusinessData({ ...businessData, description: e.target.value })
          }
          rows="4"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Describe your business, services, and what makes you unique..."
        />
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Areas
        </label>
        <p className="text-sm text-gray-600 mb-3">
          Areas where you provide services (comma-separated)
        </p>
        <input
          type="text"
          value={businessData.serviceArea.join(", ")}
          onChange={(e) =>
            setBusinessData({
              ...businessData,
              serviceArea: e.target.value
                .split(",")
                .map((area) => area.trim())
                .filter((area) => area),
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., Downtown, Midtown, Uptown"
        />
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Location Integration</h4>
        <p className="text-sm text-blue-700 mb-3">
          Connect with map services to help customers find your location
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
          Setup Map Integration
        </button>
      </div>
    </div>
  );
};

export default BusinessInfo;
