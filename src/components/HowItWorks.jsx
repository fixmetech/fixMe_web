import React from 'react';
import { Smartphone, MapPin, Wrench, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Smartphone,
      title: 'Request Service',
      description: 'Call, text, or use our app to request help. Describe your issue and location.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: MapPin,
      title: 'We Locate You',
      description: 'Our system finds the nearest certified technician and dispatches them to your location.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Wrench,
      title: 'Expert Repair',
      description: 'Our professional arrives with tools and parts to fix your issue quickly and efficiently.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: CheckCircle,
      title: 'Quality Guarantee',
      description: 'We stand behind our work with warranties and follow up to ensure your satisfaction.',
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Getting help is simple. Follow these four easy steps to get your repair service started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 bg-gray-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
              
              {/* Icon */}
              <div className={`inline-flex p-6 rounded-full ${step.color} mb-6`}>
                <step.icon className="h-8 w-8" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gray-200 transform -translate-x-1/2"></div>
              )}
            </div>
          ))}
        </div>

        {/* Emergency Note */}
        <div className="mt-16 bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
          <div className="flex items-center">
            <div className="bg-red-600 p-2 rounded-full mr-4">
              <Smartphone className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-1">Emergency Services Available 24/7</h3>
              <p className="text-red-700">
                For urgent repairs, call <span className="font-bold">(555) 911-HELP</span> and we'll dispatch immediate assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;