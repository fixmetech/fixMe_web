import React from 'react';
import { MapPin, Clock, Shield, Phone } from 'lucide-react';

const Coverage = () => {
  const coverageAreas = [
    'Downtown District',
    'Westside',
    'Eastshore',
    'Suburban Heights',
    'Industrial Zone',
    'Harbor Area',
    'University District',
    'North Hills'
  ];

  return (
    <section id="coverage" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Service Coverage Area</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive repair services throughout the metropolitan area with fast response times.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Metropolitan Coverage</h3>
                <p className="text-gray-600">Interactive map coming soon</p>
              </div>
            </div>
            
            {/* Coverage Stats */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-lg shadow-lg border">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-gray-600">Zip Codes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">24/7</div>
                  <div className="text-sm text-gray-600">Coverage</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{'< 30min'}</div>
                  <div className="text-sm text-gray-600">Response</div>
                </div>
              </div>
            </div>
          </div>

          {/* Coverage Areas List */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Areas We Serve</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {coverageAreas.map((area, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{area}</span>
                </div>
              ))}
            </div>

            {/* Service Features */}
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <Clock className="h-6 w-6 text-green-600 mr-4" />
                <div>
                  <h4 className="font-semibold text-gray-900">Fast Response Times</h4>
                  <p className="text-gray-600">Average 25-minute response for emergency services</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                <Shield className="h-6 w-6 text-blue-600 mr-4" />
                <div>
                  <h4 className="font-semibold text-gray-900">Licensed & Insured</h4>
                  <p className="text-gray-600">All technicians are certified and fully insured</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                <Phone className="h-6 w-6 text-purple-600 mr-4" />
                <div>
                  <h4 className="font-semibold text-gray-900">24/7 Availability</h4>
                  <p className="text-gray-600">Emergency services available around the clock</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expanding Coverage Notice */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-xl text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Expanding Our Reach</h3>
          <p className="text-lg mb-6">
            Don't see your area listed? We're constantly expanding our coverage. 
            Contact us to see if we can serve your location.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Check Coverage
          </button>
        </div>
      </div>
    </section>
  );
};

export default Coverage;