import React, { useState } from 'react';
import { CheckCircle, Star, AlertCircle } from 'lucide-react';
import LoadingSpinner from '../../ui/LoadingSpinner';

const PlanSelectionStep = ({ data, onSubmit, onBack, errors, loading }) => {
  const [selectedPlan, setSelectedPlan] = useState(data.selectedPlan || 'professional');

  const plans = [
    {
      id: 'standard',
      name: 'Standard',
      price: 299,
      popular: false,
      features: [
        'Up to 50 service requests/month',
        'Basic analytics dashboard',
        'Customer review management',
        'Mobile app access',
        'Email support'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 499,
      popular: true,
      features: [
        'Up to 150 service requests/month',
        'Advanced analytics & reporting',
        'Priority customer matching',
        'Marketing tools & promotions',
        'Phone & email support',
        'Custom business profile'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 799,
      popular: false,
      features: [
        'Unlimited service requests',
        'Full analytics suite',
        'Dedicated account manager',
        'API access & integrations',
        '24/7 priority support',
        'Multi-location management'
      ]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ selectedPlan, planDetails: plans.find(p => p.id === selectedPlan) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Choose Your Plan</h3>
        <p className="text-gray-600">Select the plan that best fits your business needs</p>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-center text-blue-800">
            <AlertCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">Annual Payment Required</span>
          </div>
          <p className="text-sm text-blue-700 mt-1">
            All plans are billed annually. Cancel anytime with 30-day notice.
          </p>
        </div>
      </div>

      {errors.selectedPlan && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{errors.selectedPlan}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all ${
              selectedPlan === plan.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            } ${plan.popular ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
              <div className="mt-2">
                <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600">/year</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="text-center">
              <div className={`w-4 h-4 rounded-full border-2 mx-auto ${
                selectedPlan === plan.id
                  ? 'border-blue-500 bg-blue-500'
                  : 'border-gray-300'
              }`}>
                {selectedPlan === plan.id && (
                  <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-3">What's Included in All Plans:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Verified business badge</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Customer messaging system</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Review & rating system</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm text-gray-700">Appointment scheduling</span>
          </div>
        </div>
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
          disabled={loading}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center"
        >
          {loading && <LoadingSpinner size="small" color="white" />}
          <span className={loading ? 'ml-2' : ''}>Continue</span>
        </button>
      </div>
    </form>
  );
};

export default PlanSelectionStep;