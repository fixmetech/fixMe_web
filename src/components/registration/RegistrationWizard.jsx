import React, { useState } from "react";
import { useRegistration } from "../../hooks/useRegistration";
import { useAuth } from "../../hooks/useAuth";
import BusinessInfoStep from "./steps/BusinessInfoStep";
import PlanSelectionStep from "./steps/PlanSelectionStep";
import PaymentStep from "./steps/PaymentStep";
import ActivationStep from "./steps/ActivationStep";
import StepIndicator from "./StepIndicator";
import { CheckCircle, AlertCircle } from "lucide-react";

const RegistrationWizard = () => {
  const { register } = useAuth();
  const {
    currentStep,
    maxSteps,
    formData,
    loading,
    error,
    registrationStatus,
    paymentStatus,
    activationStatus,
    goToNextStep,
    goToPrevStep,
    updateStepData,
    submitRegistration,
    submitPayment,
    activateServiceCenter,
    clearRegistrationError,
  } = useRegistration();

  const [validationErrors, setValidationErrors] = useState({});

  const validateStep = (step, data) => {
    const errors = {};

    switch (step) {
      case 1: // Business Info
        if (!data.businessName?.trim())
          errors.businessName = "Business name is required";
        if (!data.ownerName?.trim())
          errors.ownerName = "Owner name is required";
        if (!data.email?.trim()) errors.email = "Email is required";
        if (!data.phone?.trim()) errors.phone = "Phone number is required";
        if (!data.address?.trim()) errors.address = "Address is required";
        if (!data.city?.trim()) errors.city = "City is required";
        if (!data.state?.trim()) errors.state = "State is required";
        if (!data.zipCode?.trim()) errors.zipCode = "ZIP code is required";
        // if (!data.businessType)
        //   errors.businessType = "Please select a business type";
        if (!data.services || data.services.length === 0)
          errors.services = "Please select at least one service";
        break;

      case 2: // Plan Selection
        if (!data.selectedPlan) errors.selectedPlan = "Please select a plan";
        break;

      case 3: // Account Setup
        if (!data.password?.trim()) errors.password = "Password is required";
        if (data.password && data.password.length < 8) {
          errors.password = "Password must be at least 8 characters";
        }
        if (data.password !== data.confirmPassword) {
          errors.confirmPassword = "Passwords do not match";
        }
        if (!data.agreeToTerms)
          errors.agreeToTerms = "You must agree to the terms";
        if (!data.agreeToFees)
          errors.agreeToFees = "You must agree to the fee structure";
        break;

      default:
        break;
    }

    return errors;
  };

  const handleStepSubmit = async (stepData) => {
    clearRegistrationError();
    setValidationErrors({});

    const errors = validateStep(currentStep, stepData);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    // Update form data
    const stepKey = getStepKey(currentStep);
    updateStepData(stepKey, stepData);

    try {
      if (currentStep === 1) {
        // Business info step - just proceed to next step
        goToNextStep();
      } else if (currentStep === 2) {
        // Plan selection step - proceed to account setup
        goToNextStep();
      } else if (currentStep === 3) {
        // Account setup step - create Firebase account and register service center
        const authResult = await register({
          email: formData.businessInfo.email,
          password: stepData.password,
          userName: formData.businessInfo.ownerName,
          businessName: formData.businessInfo.businessName,
          role: "serviceCenter",
          isOwner: true,
          phone: formData.businessInfo.phone,
        });
        console.log("Auth Result:", authResult);

        if (authResult.success) {
          // Submit service center registration
          const registrationData = {
            uid: authResult.user.uid,
            ...formData.businessInfo,
            ...formData.planSelection,
            ...stepData,
          };

          if (registrationData.services) {
            registrationData.availableServices = registrationData.services;
            delete registrationData.services; 
          }
          
          if (typeof registrationData.availableServices === "string") {
            registrationData.availableServices = [registrationData.availableServices];
          }

          const registrationResult = await submitRegistration(registrationData);
          if (registrationResult.success) {
            goToNextStep();
          }
        } else {
          setValidationErrors({
            general: authResult.error?.message || "Registration failed",
          });
        }
      } else if (currentStep === 4) {
        // Payment step - process payment and activate account
        const paymentResult = await submitPayment(stepData);
        if (paymentResult.success) {
          const activationResult = await activateServiceCenter();
          if (!activationResult.success) {
            setValidationErrors({ general: "Account activation failed" });
          }
        } else {
          setValidationErrors({ general: "Payment processing failed" });
        }
      }
    } catch (error) {
      setValidationErrors({
        general: error.message || "An unexpected error occurred",
      });
    }
  };

  const getStepKey = (step) => {
    switch (step) {
      case 1:
        return "businessInfo";
      case 2:
        return "planSelection";
      case 3:
        return "accountSetup";
      case 4:
        return "paymentInfo";
      default:
        return "businessInfo";
    }
  };

  const renderStep = () => {
    const stepKey = getStepKey(currentStep);
    const stepData = formData[stepKey] || {};

    switch (currentStep) {
      case 1:
        return (
          <BusinessInfoStep
            data={stepData}
            onSubmit={handleStepSubmit}
            onBack={goToPrevStep}
            errors={validationErrors}
            loading={loading}
          />
        );
      case 2:
        return (
          <PlanSelectionStep
            data={stepData}
            onSubmit={handleStepSubmit}
            onBack={goToPrevStep}
            errors={validationErrors}
            loading={loading}
          />
        );
      case 3:
        return (
          <PaymentStep
            data={stepData}
            onSubmit={handleStepSubmit}
            onBack={goToPrevStep}
            errors={validationErrors}
            loading={loading}
            registrationData={formData}
          />
        );
      case 4:
        return (
          <ActivationStep
            registrationStatus={registrationStatus}
            paymentStatus={paymentStatus}
            activationStatus={activationStatus}
            error={error}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Service Center Registration
          </h1>
          <p className="text-gray-600">
            Join the FixMe network and grow your business
          </p>
        </div>

        <StepIndicator currentStep={currentStep} maxSteps={maxSteps} />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
              <span className="text-red-700">{error.message}</span>
            </div>
          )}

          {validationErrors.general && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
              <span className="text-red-700">{validationErrors.general}</span>
            </div>
          )}

          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default RegistrationWizard;
