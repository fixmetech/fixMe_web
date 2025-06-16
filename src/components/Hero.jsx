import React from 'react';
import { Clock, Calendar, Shield, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Repair Services
            <span className="block text-blue-600">When You Need Them</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            From emergency roadside assistance to scheduled home repairs, our certified technicians 
            are ready to help 24/7. Fast, reliable, and professional service you can trust.
          </p>

          {/* Main CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
              <div className="flex items-center justify-center">
                <Clock className="h-5 w-5 mr-2" />
                Request Instant Help
              </div>
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg">
              <div className="flex items-center justify-center">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule a Service
              </div>
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">100K+</div>
              <div className="text-gray-600">Repairs Completed</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.9/5</div>
              <div className="text-gray-600">Customer Rating</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{'< 30min'}</div>
              <div className="text-gray-600">Response Time</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">Licensed</div>
              <div className="text-gray-600">& Insured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;