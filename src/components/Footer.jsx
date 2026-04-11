import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section glass" id="contact">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo footer-logo">
            Holidays Solution<span className="dot">.</span>
          </div>
          <p className="footer-desc">
            Your journey begins here. We specialize in creating 
            personalized travel experiences that last a lifetime.
          </p>
        </div>
        <div className="footer-links-group">
          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h3>Legal</h3>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe for exclusive travel deals.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Email Address" />
            <button className="btn-primary">Join</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Holidays Solution. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
