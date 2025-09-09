import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        <h2>What Users Are Saying</h2>
        <div className="testimonial-card">
          <div className="testimonial-header">
            <div className="user-info">
              <div className="user-avatar-small">P</div>
              <span className="user-name">Priya</span>
            </div>
            <div className="rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className="fas fa-star"></i>
              ))}
            </div>
          </div>
          <p>"I got help during a midnight tire blowout! Mechanic arrived in 15 mins."</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
