import React from 'react';
import { CheckCircle } from 'lucide-react';

const StepIndicator = ({ currentStep, maxSteps }) => {
  const steps = [
    { number: 1, title: 'Business Info', description: 'Company details' },
    { number: 2, title: 'Plan Selection', description: 'Choose your plan' },
    { number: 3, title: 'Payment', description: 'Complete payment' },
    { number: 4, title: 'Activation', description: 'Account setup' },
  ];

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return 'completed';
    if (stepNumber === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className="flex items-center justify-center">
      {steps.map((step, index) => {
        const status = getStepStatus(step.number);
        const isLast = index === steps.length - 1;

        return (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                  status === 'completed'
                    ? 'bg-green-500 text-white'
                    : status === 'active'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {status === 'completed' ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <div className="mt-2 text-center">
                <div
                  className={`text-sm font-medium ${
                    status === 'active' ? 'text-blue-600' : 'text-gray-600'
                  }`}
                >
                  {step.title}
                </div>
                <div className="text-xs text-gray-500">{step.description}</div>
              </div>
            </div>
            {!isLast && (
              <div
                className={`w-16 h-1 mx-4 ${
                  status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;