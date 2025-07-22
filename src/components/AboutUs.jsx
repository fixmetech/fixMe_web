import React from 'react';
import aboutimage from '../images/aboutpic.webp';
import vehicleService from '../images/vehicle.webp';
import homeService from '../images/home repair.png';
import customerImg from '../images/customer.jpeg';
import serviceCenterImg from '../images/serviecenter.jpg';
import technicianImg from '../images/technician.jpg';

const AboutUs = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-800">About Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            FixMe is a centralized platform connecting customers, technicians, and service centers to solve everyday repair and maintenance needs efficiently.
          </p>
        </div>

        {/* Overview */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <img
            src={aboutimage}
            alt="FixMe overview"
            className="rounded-xl shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed">
              FixMe enables a seamless experience for all users—whether you're a customer in need of quick service, a technician looking to grow your business, or a service center managing operations digitally.
            </p>
          </div>
        </div>

        {/* Role-Based Info */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">Who Uses FixMe?</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {/* Customers */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={customerImg}
                alt="Customers"
                className="rounded-lg h-40 w-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Customers</h3>
              <p className="text-gray-600">
                Find trusted local technicians and service centers near you. Book services, track progress, and rate your experience.
              </p>
            </div>

            {/* Technicians */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={technicianImg}
                alt="Technicians"
                className="rounded-lg h-40 w-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-green-700 mb-2">Technicians</h3>
              <p className="text-gray-600">
                Get more job leads, manage service requests, and build your credibility with customer reviews and secure payments.
              </p>
            </div>

            {/* Service Centers */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={serviceCenterImg}
                alt="Service Centers"
                className="rounded-lg h-40 w-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-purple-700 mb-2">Service Centers</h3>
              <p className="text-gray-600">
                Optimize your workflow, receive bookings, manage technicians, and grow visibility with FixMe’s digital tools.
              </p>
            </div>
          </div>
        </div>

        {/* Service Categories */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">Service Categories</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white rounded-xl shadow-md p-6">
              <img
                src={homeService}
                alt="Home Services"
                className="rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Home Services</h3>
              <p className="text-gray-600">
                From plumbing and electrical to appliance repair, FixMe brings skilled home technicians to your doorstep.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <img
                src={vehicleService}
                alt="Vehicle Services"
                className="rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">Vehicle Services</h3>
              <p className="text-gray-600">
                Find nearby garages, mechanics, and diagnostics to take care of your car or bike with just a few taps.
              </p>
            </div>
          </div>
        </div>

        {/* Our Team */}
        <div>
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {['Pabodya', 'Kasun', 'Akith', 'Subahu', 'Manusha', 'Akarsha'].map((name, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <img
                  src={`https://randomuser.me/api/portraits/${idx % 2 === 0 ? 'women' : 'men'}/${20 + idx}.jpg`}
                  alt={name}
                  className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-blue-700">{name}</h3>
                <p className="text-gray-500">Developer</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
