import React, { useState } from 'react';
import './Hero.css';
import { FaTools, FaUserTie, FaClipboardList, FaHeadset, FaCreditCard, FaChartLine } from 'react-icons/fa';
import technicianImg from '../images/technician.jpg';
import Users from './UserBox';
import Services from './Services';

const Hero = () => {
  const [showUsers, setShowUsers] = useState(false); // State to toggle UserBox

  const handleGetStarted = () => {
    setShowUsers(true);
    // Optional: Scroll to UserBox
    setTimeout(() => {
      const el = document.getElementById('user-box-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div>
      <div className="hero-container">
        {/* Background slideshow & overlay */}
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>

        <div className="hero-inner">
          {/* Circle with icons */}
          <div className="circle-container">
            <img src={technicianImg} alt="Center" className="center-circle" />
            <div className="orbit-container">
              <div className="orbit orbit1"><FaTools /></div>
              <div className="orbit orbit2"><FaUserTie /></div>
              <div className="orbit orbit3"><FaClipboardList /></div>
              <div className="orbit orbit4"><FaHeadset /></div>
              <div className="orbit orbit5"><FaCreditCard /></div>     
              <div className="orbit orbit6"><FaChartLine /></div>  
            </div>
          </div>

          {/* Text content */}
          <div className="hero-content">
            <h1>Join With Us</h1>
            <p>Connecting technicians and customers with a seamless, centralized platform.</p>
            <button onClick={handleGetStarted} className="hero-button">
              Get Started →
            </button>
          </div>
        </div>
      </div>

      {/* Conditionally show UserBox */}
      {showUsers && (
        <div id="user-box-section">
          <Users />
        </div>
      )}

      <Services />
    </div>
  );
};

export default Hero;
