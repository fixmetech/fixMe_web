// components/CommonPopup.jsx
import React, { useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle, Trash2 } from "lucide-react";

const CommonPopup = ({ 
  message, 
  onClose, 
  type = "info", 
  duration = 5000, 
  position = "top-right",
  showIcon = true,
  autoClose = true,
  onConfirm,   
  onCancel     
}) => {
  // Don't render if no message
  if (!message) return null;

  // Auto close functionality (disabled for confirm type)
  useEffect(() => {
    if (autoClose && type !== "confirm" && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, type, onClose]);

  // Define styles based on type
  const getPopupStyles = () => {
    switch (type) {
      case "success":
        return {
          bg: "bg-green-50 border-green-200",
          text: "text-green-800",
          icon: CheckCircle,
          iconColor: "text-green-500"
        };
      case "error":
        return {
          bg: "bg-red-50 border-red-200",
          text: "text-red-800",
          icon: AlertCircle,
          iconColor: "text-red-500"
        };
      case "warning":
        return {
          bg: "bg-yellow-50 border-yellow-200",
          text: "text-yellow-800",
          icon: AlertTriangle,
          iconColor: "text-yellow-500"
        };
      case "confirm":
        return {
          bg: "bg-white border-gray-300",
          text: "text-gray-800",
          icon: Trash2,
          iconColor: "text-red-500"
        };
      case "info":
      default:
        return {
          bg: "bg-blue-50 border-blue-200",
          text: "text-blue-800",
          icon: Info,
          iconColor: "text-blue-500"
        };
    }
  };

  // Define position styles
  const getPositionStyles = () => {
    switch (position) {
      case "top-left":
        return "top-4 left-4";
      case "top-center":
        return "top-4 left-1/2 transform -translate-x-1/2";
      case "top-right":
      default:
        return "top-4 right-4";
      case "bottom-left":
        return "bottom-4 left-4";
      case "bottom-center":
        return "bottom-4 left-1/2 transform -translate-x-1/2";
      case "bottom-right":
        return "bottom-4 right-4";
    }
  };

  const styles = getPopupStyles();
  const IconComponent = styles.icon;

  return (
    <div className={`fixed ${getPositionStyles()} z-50 max-w-md`}>
      <div 
        className={`
          ${styles.bg} ${styles.text} 
          border rounded-lg shadow-lg p-4 
          animate-in slide-in-from-top-2 duration-300
        `}
      >
        <div className="flex items-start gap-3">
          {showIcon && (
            <IconComponent 
              size={20} 
              className={`${styles.iconColor} flex-shrink-0 mt-0.5`} 
            />
          )}
          <div className="flex-1">
            <p className="text-sm font-medium leading-relaxed">{message}</p>

            {type === "confirm" && (
              <div className="flex justify-end gap-2 mt-3">
                <button
                  onClick={onCancel || onClose}
                  className="px-3 py-1 text-sm border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (onConfirm) onConfirm();
                    onClose();
                  }}
                  className="px-3 py-1 text-sm text-white bg-red-500 rounded-lg hover:bg-red-600"
                >
                  Confirm
                </button>
              </div>
            )}
          </div>

          {type !== "confirm" && (
            <button
              onClick={onClose}
              className={`
                ${styles.text} hover:opacity-70 
                flex-shrink-0 transition-opacity duration-200
              `}
              aria-label="Close notification"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Hook for managing popup state
export const usePopup = () => {
  const [popup, setPopup] = React.useState({
    show: false,
    message: "",
    type: "info",
    onConfirm: null,
    onCancel: null
  });

  const showPopup = (message, type = "info", options = {}) => {
    setPopup({
      show: true,
      message,
      type,
      ...options
    });
  };

  const hidePopup = () => {
    setPopup(prev => ({ ...prev, show: false }));
  };

  // Convenience methods for common operations
  const showSuccess = (message, options = {}) => showPopup(message, "success", options);
  const showError = (message, options = {}) => showPopup(message, "error", options);
  const showWarning = (message, options = {}) => showPopup(message, "warning", options);
  const showInfo = (message, options = {}) => showPopup(message, "info", options);

  // Confirmation popup
  const confirm = (message, onConfirm, onCancel) => {
    showPopup(message, "confirm", { autoClose: false, onConfirm, onCancel });
  };

  // Predefined messages for CRUD operations
  const crud = {
    added: (item = "Item") => showSuccess(`${item} added successfully!`),
    updated: (item = "Item") => showSuccess(`${item} updated successfully!`),
    deleted: (item = "Item") => showSuccess(`${item} deleted successfully!`),
    saved: (item = "Changes") => showSuccess(`${item} saved successfully!`),
    failed: (action = "Operation", error = "") => showError(`${action} failed${error ? `: ${error}` : "!"}`),
    unauthorized: () => showError("You don't have permission to perform this action"),
    networkError: () => showError("Network error. Please check your connection and try again"),
    validationError: (field = "Input") => showError(`${field} is required or invalid`)
  };

  return {
    popup,
    showPopup,
    hidePopup,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    confirm,
    crud
  };
};

export default CommonPopup;
