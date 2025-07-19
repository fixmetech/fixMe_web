import { useSelector, useDispatch } from 'react-redux';
import {
  registerServiceCenter,
  processPayment,
  activateAccount,
  setCurrentStep,
  nextStep,
  prevStep,
  updateFormData,
  clearFormData,
  clearError,
  resetRegistration,
} from '../store/slices/registrationSlice';

export const useRegistration = () => {
  const dispatch = useDispatch();
  const {
    currentStep,
    maxSteps,
    formData,
    registrationId,
    paymentId,
    loading,
    error,
    registrationStatus,
    paymentStatus,
    activationStatus,
  } = useSelector((state) => state.registration);

  const goToStep = (step) => {
    dispatch(setCurrentStep(step));
  };

  const goToNextStep = () => {
    dispatch(nextStep());
  };

  const goToPrevStep = () => {
    dispatch(prevStep());
  };

  const updateStepData = (step, data) => {
    dispatch(updateFormData({ step, data }));
  };

  const clearForm = () => {
    dispatch(clearFormData());
  };

  const clearRegistrationError = () => {
    dispatch(clearError());
  };

  const resetRegistrationFlow = () => {
    dispatch(resetRegistration());
  };

  const submitRegistration = async (registrationData) => {
    try {
      const result = await dispatch(registerServiceCenter(registrationData));
      return { success: !result.error, error: result.error, data: result.payload };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const submitPayment = async (paymentData) => {
    try {
      const result = await dispatch(processPayment({ 
        paymentData, 
        registrationId 
      }));
      return { success: !result.error, error: result.error, data: result.payload };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const activateServiceCenter = async () => {
    try {
      const result = await dispatch(activateAccount({ 
        registrationId, 
        paymentId 
      }));
      return { success: !result.error, error: result.error, data: result.payload };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const isStepCompleted = (step) => {
    switch (step) {
      case 1:
        return Object.keys(formData.businessInfo).length > 0;
      case 2:
        return Object.keys(formData.planSelection).length > 0;
      case 3:
        return registrationStatus === 'completed';
      case 4:
        return paymentStatus === 'completed' && activationStatus === 'completed';
      default:
        return false;
    }
  };

  const canProceedToStep = (step) => {
    if (step <= currentStep) return true;
    
    for (let i = 1; i < step; i++) {
      if (!isStepCompleted(i)) return false;
    }
    return true;
  };

  const getStepStatus = (step) => {
    if (step < currentStep) return 'completed';
    if (step === currentStep) return 'active';
    return 'pending';
  };

  return {
    currentStep,
    maxSteps,
    formData,
    registrationId,
    paymentId,
    loading,
    error,
    registrationStatus,
    paymentStatus,
    activationStatus,
    goToStep,
    goToNextStep,
    goToPrevStep,
    updateStepData,
    clearForm,
    clearRegistrationError,
    resetRegistrationFlow,
    submitRegistration,
    submitPayment,
    activateServiceCenter,
    isStepCompleted,
    canProceedToStep,
    getStepStatus,
  };
};

export default useRegistration;