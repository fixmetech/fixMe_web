import React, { useState } from 'react';
import { Lock, Eye, EyeOff, DollarSign, CreditCard, AlertCircle } from 'lucide-react';
import LoadingSpinner from '../../ui/LoadingSpinner';

const PaymentStep = ({ data, onSubmit, onBack, errors, loading, registrationData }) => {
  const [formData, setFormData] = useState({
    password: data.password || '',
    confirmPassword: data.confirmPassword || '',
    agreeToTerms: data.agreeToTerms || false,
    agreeToFees: data.agreeToFees || false,
  });
  const [showPassword, setShowPassword] = useState(false);

  const selectedPlan = registrationData.planSelection?.planDetails;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Account Setup & Payment</h3>
        <p className="text-gray-600">Create your secure account credentials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Create password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password *
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Confirm password"
            />
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
          )}
        </div>
      </div>

      {selectedPlan && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <DollarSign className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-800 mb-2">Payment & Billing Information</h4>
              <p className="text-sm text-yellow-700 mb-3">
                Your selected <strong>{selectedPlan.name}</strong> plan 
                costs <strong>${selectedPlan.price}/year</strong>
              </p>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Payment will be processed after account verification</li>
                <li>• 14-day free trial included with all plans</li>
                <li>• Cancel anytime with 30-day notice</li>
                <li>• All major credit cards accepted</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <label className="flex items-start">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleInputChange}
            className={`mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ${
              errors.agreeToTerms ? 'border-red-500' : ''
            }`}
          />
          <span className="ml-3 text-sm text-gray-700">
            I agree to the{' '}
            <a href="/terms" className="text-blue-600 hover:text-blue-700 underline" target="_blank" rel="noopener noreferrer">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-blue-600 hover:text-blue-700 underline" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.agreeToTerms && (
          <p className="text-sm text-red-600 ml-7">{errors.agreeToTerms}</p>
        )}

        <label className="flex items-start">
          <input
            type="checkbox"
            name="agreeToFees"
            checked={formData.agreeToFees}
            onChange={handleInputChange}
            className={`mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded ${
              errors.agreeToFees ? 'border-red-500' : ''
            }`}
          />
          <span className="ml-3 text-sm text-gray-700">
            I understand and agree to the annual registration fee of{' '}
            <strong>${selectedPlan?.price || 0}</strong> and 
            the billing terms outlined above
          </span>
        </label>
        {errors.agreeToFees && (
          <p className="text-sm text-red-600 ml-7">{errors.agreeToFees}</p>
        )}
      </div>

      <div className="flex justify-between pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Previous
        </button>
        <button
          type="submit"
          disabled={loading || !formData.agreeToTerms || !formData.agreeToFees}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center"
        >
          {loading && <LoadingSpinner size="small" color="white" />}
          <CreditCard className="w-5 h-5 mr-2" />
          <span className={loading ? 'ml-2' : ''}>Complete Registration</span>
        </button>
      </div>
    </form>
  );
};

export default PaymentStep;