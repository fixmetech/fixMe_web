import React from 'react';
import { Home, Car, ArrowRightCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to <span className="text-yellow-400">FixMe</span>!
        </h1>
        <p className="text-lg md:text-xl text-blue-100">
          Your Trusted Partner for Home and Vehicle Repair Services
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Home Service Center */}
        <div className="bg-white text-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Home className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold">Home Service Center</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Register your home service business and reach thousands of customers looking for electricians, plumbers, and other household repair experts.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
          >
            Register Now <ArrowRightCircle className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* Vehicle Service Center */}
        <div className="bg-white text-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Car className="h-6 w-6 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-semibold">Vehicle Service Center</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Own a garage or vehicle repair center? Sign up to list your services, from oil changes to diagnostics, and grow your local presence.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-5 py-2 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition"
          >
            Register Now <ArrowRightCircle className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
