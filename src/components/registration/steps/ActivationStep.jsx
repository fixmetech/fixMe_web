import React from 'react';
import { CheckCircle, AlertCircle, Clock, CreditCard } from 'lucide-react';
import LoadingSpinner from '../../ui/LoadingSpinner';

const ActivationStep = ({ 
  registrationStatus, 
  paymentStatus, 
  activationStatus, 
  error 
}) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      case 'processing':
      case 'activating':
        return <LoadingSpinner size="medium" color="blue" />;
      default:
        return <Clock className="w-6 h-6 text-gray-400" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      case 'processing':
        return 'Processing...';
      case 'activating':
        return 'Activating...';
      default:
        return 'Pending';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'failed':
        return 'text-red-600';
      case 'processing':
      case 'activating':
        return 'text-blue-600';
      default:
        return 'text-gray-500';
    }
  };

  const isAllCompleted = 
    registrationStatus === 'completed' && 
    paymentStatus === 'completed' && 
    activationStatus === 'completed';

  const hasError = 
    registrationStatus === 'failed' || 
    paymentStatus === 'failed' || 
    activationStatus === 'failed';

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Account Activation</h3>
        <p className="text-gray-600">
          {isAllCompleted 
            ? 'Your account has been successfully activated!'
            : hasError
            ? 'There was an issue with your registration'
            : 'Please wait while we process your registration and payment'
          }
        </p>
      </div>

      <div className="space-y-4">
        {/* Registration Status */}
        <div className="flex items-center p-4 bg-gray-50 rounded-lg">
          <div className="flex-shrink-0 mr-4">
            {getStatusIcon(registrationStatus)}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">Account Registration</h4>
            <p className="text-sm text-gray-600">Creating your service center account</p>
          </div>
          <div className={`font-medium ${getStatusColor(registrationStatus)}`}>
            {getStatusText(registrationStatus)}
          </div>
        </div>

        {/* Payment Status */}
        <div className="flex items-center p-4 bg-gray-50 rounded-lg">
          <div className="flex-shrink-0 mr-4">
            {getStatusIcon(paymentStatus)}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">Payment Processing</h4>
            <p className="text-sm text-gray-600">Processing your annual registration fee</p>
          </div>
          <div className={`font-medium ${getStatusColor(paymentStatus)}`}>
            {getStatusText(paymentStatus)}
          </div>
        </div>

        {/* Activation Status */}
        <div className="flex items-center p-4 bg-gray-50 rounded-lg">
          <div className="flex-shrink-0 mr-4">
            {getStatusIcon(activationStatus)}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">Account Activation</h4>
            <p className="text-sm text-gray-600">Activating your service center profile</p>
          </div>
          <div className={`font-medium ${getStatusColor(activationStatus)}`}>
            {getStatusText(activationStatus)}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
            <div>
              <h4 className="font-medium text-red-800">Registration Error</h4>
              <p className="text-sm text-red-700 mt-1">{error.message}</p>
            </div>
          </div>
        </div>
      )}

      {isAllCompleted && (
        <div className="p-6 bg-green-50 border border-green-200 rounded-lg text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-green-800 mb-2">
            Welcome to FixMe!
          </h4>
          <p className="text-green-700 mb-4">
            Your service center account has been successfully activated. You can now start receiving customer requests and managing your business through our platform.
          </p>
          <div className="space-y-2">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Go to Dashboard
            </button>
            <button className="w-full bg-white hover:bg-gray-50 text-green-600 border border-green-600 px-6 py-3 rounded-lg font-medium transition-colors">
              Complete Profile Setup
            </button>
          </div>
        </div>
      )}

      {hasError && (
        <div className="text-center pt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Try Again
          </button>
        </div>
      )}

      {!isAllCompleted && !hasError && (
        <div className="text-center pt-6">
          <p className="text-sm text-gray-500">
            This process may take a few minutes. Please don't close this window.
          </p>
        </div>
      )}
    </div>
  );
};

export default ActivationStep;