import React from 'react';
import './JoinTeam.css';
import Logo from '../../images/Logo.jpg';

const JoinTeam = () => {
  return (
    <section className="join-team-section">
      <div className="join-team-container">
        <h2 className="join-team-title">Join Our Growing Network</h2>
        <p className="join-team-description">
          Be part of the FixMe family. Whether you're a skilled technician or a service center,
          there's a place for you in our network.
        </p>
        <div className="join-team-buttons">
          <button className="join-button technician-button">
            Join as Technician
          </button>
          <button className="join-button service-center-button">
            Register Service Center
          </button>
        </div>
      </div>
    </section>
  );
};

export default JoinTeam;
