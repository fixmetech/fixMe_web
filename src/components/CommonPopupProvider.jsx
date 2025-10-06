// CommonPopupProvider.jsx
import React, { createContext, useContext, useState, useCallback } from "react";
import CommonPopup from "./CommonPopUp";

const PopupContext = createContext();

export const CommonPopupProvider = ({ children }) => {
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "info",
    onConfirm: null,
    onCancel: null,
  });

  const showPopup = useCallback((message, type = "info", options = {}) => {
    setPopup({
      show: true,
      message,
      type,
      ...options,
    });
  }, []);

  const hidePopup = useCallback(() => {
    setPopup((prev) => ({ ...prev, show: false }));
  }, []);

  const confirm = useCallback((message, onConfirm, onCancel) => {
    setPopup({
      show: true,
      message,
      type: "confirm",
      autoClose: false,
      onConfirm,
      onCancel,
    });
  }, []);

  // ✅ Add these helpers
  const showSuccess = useCallback((message) => {
    showPopup(message, "success");
  }, [showPopup]);

  const showError = useCallback((message) => {
    showPopup(message, "error");
  }, [showPopup]);

  const value = {
    showPopup,
    hidePopup,
    confirm,
    showSuccess, 
    showError,   
  };

  return (
    <PopupContext.Provider value={value}>
      {children}
      {popup.show && (
        <CommonPopup
          message={popup.message}
          type={popup.type}
          onClose={hidePopup}
          onConfirm={popup.onConfirm}
          onCancel={popup.onCancel}
        />
      )}
    </PopupContext.Provider>
  );
};

export const usePopup = () => useContext(PopupContext);
