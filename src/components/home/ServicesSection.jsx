import React from 'react';
import vehicleIcon from '../../images/vehicle-icon.jpeg';
import homeIcon from '../../images/house-icon.jpeg';
import './ServicesSection.css';

const ServicesSection = () => {
  return (
    <section className="services">
      <div className="container">
        <h2>One App, Two Lifelines</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon vehicle">
              <img src={vehicleIcon} alt="Vehicle Services" className="service-icon-img" />
            </div>
            <h3>Vehicle Services</h3>
            <p>Roadside help, car wash, and more</p>
          </div>
          <div className="service-card">
            <div className="service-icon home">
              <img src={homeIcon} alt="Home Services" className="service-icon-img" />
            </div>
            <h3>Home Services</h3>
            <p>Plumbing, AC, electrical repairs</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
