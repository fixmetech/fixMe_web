import React from 'react';
import './HeroSection.css';
import mechImage from '../../images/mech.png';
import googlePlayIcon from '../../images/google-play.png';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">Instant Help for Vehicle & Home Emergencies</h1>
          <p className="hero-subtext">
            Connect with verified providers near you in real-time. Stress-free solutions, one tap away.
          </p>
          <div className="hero-buttons">
            <a href="https://play.google.com/store/games?device=phone" className="hero-btn hero-btn-google" target="_blank"
              rel="noopener noreferrer">
              <i class="fa-brands fa-google-play"></i>
              <span className="btn-text">
                <span className="small-text">GET IT ON</span>
                <span className="large-text">Google Play</span>
              </span>
            </a>
            <a href="https://www.apple.com/app-store/" className="hero-btn hero-btn-appstore" target="_blank"
              rel="noopener noreferrer">
              <i className="fab fa-apple hero-btn-icon"></i>
              <span className="btn-text">
                <span className="small-text">Download on the</span>
                <span className="large-text">App Store</span>
              </span>
            </a>
          </div>
        </div>
        <div className="hero-right">
          <img src={mechImage} alt="Mechanic" className="hero-car-img" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
