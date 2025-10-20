import React, { useState, useEffect } from 'react';
import {
  Users,
  Wrench,
  Building2,
  Star,
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  Shield,
} from 'lucide-react';
import customer from '../images/customer.jpeg';
import technician from '../images/technician.jpg';
import servicecenter from '../images/serviecenter.jpg';
import mobile from '../images/mobile.webp';
import mobile2 from '../images/customermobile.jpg';
import web from '../images/web app.jpg';
import playstore from '../images/google-play-badge.png';

const UserBox = () => {
  const [activeCard, setActiveCard] = useState(0);

  const roles = [
    {
      title: 'Customer',
      subtitle: 'Find Expert Help Instantly',
      icon: Users,
      features: [
        { icon: MapPin, text: 'Find nearby skilled technicians' },
        { icon: Clock, text: 'Real-time job tracking & updates' },
        { icon: Shield, text: 'Verified professionals only' },
        { icon: Star, text: 'Rate & review experiences' },
      ],
      img: customer,
      mobileImg: mobile,
      showPlaystore: true
    },
    {
      title: 'Technician',
      subtitle: 'Grow Your Business',
      icon: Wrench,
      features: [
        { icon: ArrowRight, text: 'Connect with more customers' },
        { icon: CheckCircle, text: 'Manage jobs efficiently' },
        { icon: Star, text: 'Build your reputation' },
        { icon: Shield, text: 'Secure payment system' },
      ],
      img: technician,
      mobileImg: mobile2,
      showPlaystore: true
    },
    {
      title: 'Service Center',
      subtitle: 'Digitize Your Operations',
      icon: Building2,
      features: [
        { icon: Clock, text: 'Streamline appointment booking' },
        { icon: Users, text: 'Increase customer visibility' },
        { icon: CheckCircle, text: 'Digital workflow management' },
        { icon: Star, text: 'Analytics & insights dashboard' },
      ],
      img: servicecenter,
      mobileImg: web,
      showPlaystore: false,
      ctaText: 'Register Now',
      link: 'http://localhost:5173/register',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % roles.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const FeatureItem = ({ feature, index, isActive }) => (
    <div
      className={`flex items-center space-x-3 transition-all duration-500 transform ${
        isActive ? 'translate-x-2' : ''
      }`}
    >
      <div
        className={`flex-shrink-0 p-1 rounded-lg bg-blue-100 transition-all duration-300 ${
          isActive ? 'scale-110' : ''
        }`}
      >
        <feature.icon className="w-4 h-4 text-blue-600" />
      </div>
      <span className="text-gray-600 text-sm">{feature.text}</span>
    </div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-br from-white to-blue-50 py-12 px-6 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
          Choose Your Role
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Join thousands of satisfied users on our platform
        </p>
      </div>

      <div className="space-y-8">
        {roles.map((role, index) => {
          const Icon = role.icon;
          const isActive = activeCard === index;

          return (
            <div
              key={role.title}
              className={`flex flex-col md:flex-row bg-white rounded-2xl shadow-md transition-transform duration-500 ${
                isActive ? 'scale-105' : 'hover:scale-[1.02]'
              }`}
              onMouseEnter={() => setActiveCard(index)}
            >
              {/* Left Content */}
              <div className="md:w-[62%] md:h-[30%] p-2 flex flex-col justify-between space-y-1">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 bg-blue-100 rounded-xl ${isActive && 'scale-110 bg-blue-200'}`}>
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{role.title}</h3>
                      <p className="text-sm text-blue-600">{role.subtitle}</p>
                    </div>
                  </div>

                  {/* Mobile Image */}
                  <img
                    src={role.mobileImg}
                    alt={`${role.title} app`}
                    className="w-24 h-auto mask-b-to-pink-200 md:w-32 object-contain rounded-xl animate-bounce"
                  />
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {role.features.map((feature, i) => (
                    <FeatureItem key={i} feature={feature} index={i} isActive={isActive} />
                  ))}
                </div>

                {/* Playstore Badge */}
                {role.showPlaystore && (
                  <div className="flex justify-center mt-4">
                    <a
                      href="https://play.google.com/store/apps/details?id=your.app.id"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={playstore}
                        alt="Download on Play Store"
                        className="w-32 hover:scale-105 transition-transform"
                      />
                    </a>
                  </div>
                )}

                {/* CTA Button */}
                {role.ctaText && (
                  <a
                    href={role.link}
                    className="mx-auto mt-4 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-full shadow-md hover:shadow-lg transition-all w-fit"
                  >
                    {role.ctaText}
                  </a>
                )}
              </div>

              {/* Right Side Image */}
              <div className="md:w-[38%]  overflow-hidden">
                <img
                  src={role.img}
                  alt={role.title}
                  className="w-full h-full object-cover transition-transform duration-700 rounded-r-2xl"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
        {[
          { number: '10+', label: 'Happy Customers' },
          { number: '5+', label: 'Skilled Technicians' },
          { number: '50+', label: 'Service Centers' },
          { number: '3.9★', label: 'Average Rating' },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition-all"
          >
            <div className="text-2xl font-bold text-blue-600">{stat.number}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UserBox;