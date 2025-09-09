import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <h2>Key Features</h2>
        <div className="features-list">
          <div className="feature-item">
            <i class="fa-solid fa-location-dot"></i>
            <span>Real-time Tracking</span>
          </div>
          <div className="feature-item">
            <i class="fa-solid fa-circle-check"></i>
            <span>Verified Providers</span>
          </div>
          <div className="feature-item">
            <i class="fa-solid fa-user-gear"></i>
            <span>Support Local Techs</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
