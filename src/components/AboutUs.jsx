import React from 'react';
import aboutimage from '../images/aboutpic.webp';
import vehicleService from '../images/vehicle.webp';
import homeService from '../images/home repair.png';

const AboutUs = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-800">About Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            FixMe helps manage and connect Home & Vehicle Service Centers to customers seamlessly.
          </p>
        </div>

        {/* About Section */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <img
            src={aboutimage}
            alt="FixMe overview"
            className="-xl shadow-lg radi"
          />
          <div>
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed">
              FixMe is your trusted digital platform that connects home and vehicle service centers with customers.
              Whether you're a homeowner or vehicle owner, FixMe helps you book, manage, and track appointments
              with skilled professionals. Our mission is to bring transparency, reliability, and ease to service
              center management — for businesses and customers alike.
            </p>
          </div>
        </div>

        {/* Service Types */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">Our Service Centers</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white rounded-xl shadow-md p-6">
              <img
                src={homeService}
                alt="Home Service"
                className="rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Home Service Centers</h3>
              <p className="text-gray-600">
                From plumbing to electrical and appliance repairs, FixMe connects local home service providers
                with customers looking for quality help.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <img
                src={vehicleService}
                alt="Vehicle Service"
                className="rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">Vehicle Service Centers</h3>
              <p className="text-gray-600">
                Mechanics, garages, and diagnostic centers can showcase their services, receive bookings,
                and grow visibility with the FixMe platform.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-8">What You Can Do With FixMe</h2>
          <ul className="flex flex-wrap justify-center gap-6 text-gray-700 text-lg">
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">📅 Schedule Bookings</li>
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">🛠 Manage Services</li>
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">💬 Chat with Customers</li>
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">⭐ View Reviews</li>
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">🔔 Notifications</li>
            <li className="bg-white px-6 py-3 rounded-lg shadow-sm">📝 Collect Feedback</li>
          </ul>
        </div>

        {/* Our Team */}
        <div>
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {['Pabodya', 'Kasun', 'Akith', 'Subahu', 'Manusha', 'Akarsha'].map((name, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <img
                  src={`https://randomuser.me/api/portraits/${idx % 6 === 0 ? 'women' : 'men'}/${20 + idx}.jpg`}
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
