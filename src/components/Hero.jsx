import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import { FaTools, FaUserTie, FaClipboardList, FaHeadset } from 'react-icons/fa';
import technicianImg from '../images/technician.jpg';
import Users from './UserBox';
import Services from './Services';

const Hero = () => {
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
            </div>
          </div>

          {/* Text content */}
          <div className="hero-content">
            <h1>Join With Us</h1>
            <p>Connecting technicians and customers with a seamless, centralized platform.</p>
            <Link to="./UserBox" className="hero-button">Get Started →</Link>
          </div>
        </div>
        
      </div>
      <Users/>
      <Services/>
    </div>
  );
};

export default Hero;
