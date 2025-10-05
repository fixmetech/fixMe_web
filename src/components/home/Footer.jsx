import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Logo from '../../images/Logo.jpg';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={Logo} alt="FixMe" />
              <span className="footer-logo-text">FixMe</span>
            </div>
            <p className="footer-description">
              Your trusted partner for emergency vehicle and home services. Fast, reliable, and available 24/7.
            </p>
            <div className="social-links">
              <a href="#" className="social-link facebook" aria-label="Follow us on Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="social-link twitter" aria-label="Follow us on Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-link instagram" aria-label="Follow us on Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-link linkedin" aria-label="Follow us on LinkedIn">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Vehicle Repair</a></li>
              <li><a href="#" className="footer-link">Roadside Assistance</a></li>
              <li><a href="#" className="footer-link">Plumbing Services</a></li>
              <li><a href="#" className="footer-link">Electrical Work</a></li>
              <li><a href="#" className="footer-link">AC Repair</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="footer-heading">Support</h3>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Emergency Hotline</a></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="footer-heading">Get in Touch</h3>
            <ul className="footer-list footer-contact">
              <li>+94 (11) 200 3000</li>
              <li>support@fixme.com</li>
              <li>Island-wide service</li>
            </ul>
            <div className="store-buttons">
              <a href="#" className="store-button">
                <i className="fa-brands fa-google-play"></i>
                <div className="store-button-text">
                  <span className="store-button-label">Get it on</span>
                  <span className="store-button-name">Google Play</span>
                </div>
              </a>
              <a href="#" className="store-button">
                <i className="fa-brands fa-apple"></i>
                <div className="store-button-text">
                  <span className="store-button-label">Download on the</span>
                  <span className="store-button-name">App Store</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 FixMe. All rights reserved.</p>
          <div className="footer-payments">
            <span className="payment-text">Secure payments</span>
            <div className="payment-icons">
              <i className="fa-brands fa-cc-visa"></i>
              <i className="fa-brands fa-cc-mastercard"></i>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
