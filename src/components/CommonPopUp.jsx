// components/CommonPopup.jsx
import React from "react";
import { X } from "lucide-react";

const CommonPopup = ({ message, onClose, type = "error" }) => {
  if (!message) return null; // Don't render if no message

  const bgColor =
    type === "error" ? "bg-red-100 border-red-500 text-red-700" :
    type === "success" ? "bg-green-100 border-green-500 text-green-700" :
    "bg-blue-100 border-blue-500 text-blue-700";

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className={`border-l-4 p-4 rounded shadow-lg ${bgColor}`}>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">{message}</span>
          <button onClick={onClose} className="ml-3 text-gray-500 hover:text-gray-700">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommonPopup;
