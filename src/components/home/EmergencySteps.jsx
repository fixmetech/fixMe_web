import React from 'react';
import './EmergencySteps.css';

const EmergencySteps = () => {
  return (
    <section className="emergency-steps">
      <div className="container">
        <div className="steps-content">
          <div className="steps-text">
            <h2>Emergency Help in 3 Steps</h2>
            <p>Follow these simple steps for quick assistance.</p>
            <button className="btn-find-now">Find Now</button>
          </div>
          <div className="steps-visual">
            <div className="step-item">
              <div className="step-icon">
                <i className="fas fa-cog"></i>
              </div>
              <div className="step-text">
                <h4>Choose Service</h4>
                <p>Vehicle or Home repairs?</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-icon">
                <i className="fas fa-hand-pointer"></i>
              </div>
              <div className="step-text">
                <h4>Tap 'Find Now'</h4>
                <p>Get connected to the nearest provider.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="step-text">
                <h4>Track Provider Arrival</h4>
                <p>Real-time updates on your service status.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySteps;
