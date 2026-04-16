import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">U</div>
            <div>
              <span className="footer-logo-main">Unisante</span>
              <span className="footer-logo-sub">Pharmaceuticals</span>
            </div>
          </div>
          <p className="footer-tagline">
            Committed to advancing health through innovative pharmaceutical solutions.
            Quality, safety, and care in every product.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Products */}
        <div className="footer-col">
          <h4>Our Products</h4>
          <ul>
            <li><Link to="/products">Antibiotics</Link></li>
            <li><Link to="/products">Cardiovascular</Link></li>
            <li><Link to="/products">Vitamins & Supplements</Link></li>
            <li><Link to="/products">Pain Relief</Link></li>
            <li><Link to="/products">Dermatology</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📍</span>
              123 Pharma Avenue, Health City, HC 10001
            </li>
            <li>
              <span className="contact-icon">📞</span>
              +1 (800) 123-4567
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              info@unisante.com
            </li>
            <li>
              <span className="contact-icon">🕐</span>
              Mon–Fri: 9:00 AM – 6:00 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Unisante Pharmaceuticals. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Regulatory Info</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
