import React from 'react';
import { Car, Home, Wrench, Zap, Droplets, Wind, Hammer, Smartphone } from 'lucide-react';

const ServiceCategories = () => {
  const vehicleServices = [
    { icon: Car, title: 'Roadside Assistance', description: 'Jump starts, lockouts, fuel delivery', price: 'From $49' },
    { icon: Wrench, title: 'Mechanical Repairs', description: 'Engine, transmission, brake repairs', price: 'From $89' },
    { icon: Car, title: 'Tire Services', description: 'Flat tire repair, tire changes', price: 'From $39' },
    { icon: Car, title: 'Towing Services', description: 'Emergency and scheduled towing', price: 'From $79' }
  ];

  const homeServices = [
    { icon: Droplets, title: 'Plumbing', description: 'Leaks, clogs, installations', price: 'From $79' },
    { icon: Zap, title: 'Electrical', description: 'Wiring, outlets, lighting', price: 'From $99' },
    { icon: Wind, title: 'HVAC', description: 'Heating, cooling, ventilation', price: 'From $129' },
    { icon: Hammer, title: 'Appliance Repair', description: 'Washer, dryer, refrigerator', price: 'From $89' }
  ];

  const ServiceCard = ({ service, category }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      <div className={`inline-flex p-3 rounded-lg mb-4 ${category === 'vehicle' ? 'bg-red-100' : 'bg-blue-100'}`}>
        <service.icon className={`h-6 w-6 ${category === 'vehicle' ? 'text-red-600' : 'text-blue-600'}`} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-gray-900">{service.price}</span>
        <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          category === 'vehicle' 
            ? 'bg-red-600 hover:bg-red-700 text-white' 
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}>
          Book Now
        </button>
      </div>
    </div>
  );

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're stranded on the road or need home repairs, our certified professionals are here to help
          </p>
        </div>

        {/* Vehicle Services */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <div className="bg-red-600 p-3 rounded-lg mr-4">
              <Car className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Vehicle Breakdown Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicleServices.map((service, index) => (
              <ServiceCard key={index} service={service} category="vehicle" />
            ))}
          </div>
        </div>

        {/* Home Services */}
        <div>
          <div className="flex items-center mb-8">
            <div className="bg-blue-600 p-3 rounded-lg mr-4">
              <Home className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Home Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServices.map((service, index) => (
              <ServiceCard key={index} service={service} category="home" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;