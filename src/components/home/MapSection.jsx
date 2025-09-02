import React from 'react';
import mapImage from '../../images/map.png';
import './MapSection.css';

const MapSection = () => {
  return (
    <section className="map-section">
      <div className="container">
        <div className="map-container">
          <div className="map-background" style={{ backgroundImage: `url(${mapImage})` }}>
            <div className="map-overlay-text">
              <h3>Find providers nearby on the live map for instant help.</h3>
            </div>
            <div className="map-markers">
              <div className="marker marker-1">
                <i className="fas fa-map-marker-alt"></i>
                <div className="pulse"></div>
              </div>
              <div className="marker marker-2">
                <i className="fas fa-map-marker-alt"></i>
                <div className="pulse"></div>
              </div>
              <div className="marker marker-3">
                <i className="fas fa-map-marker-alt"></i>
                <div className="pulse"></div>
              </div>
              <div className="marker marker-4">
                <i className="fas fa-map-marker-alt"></i>
                <div className="pulse"></div>
              </div>
              <div className="marker marker-5">
                <i className="fas fa-map-marker-alt"></i>
                <div className="pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
