import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { number: '25+', label: 'Years of Excellence' },
  { number: '500+', label: 'Products Available' },
  { number: '80+', label: 'Countries Served' },
  { number: '10K+', label: 'Healthcare Partners' },
];

const featuredProducts = [
  {
    icon: '💊',
    name: 'UniAmox 500',
    category: 'Antibiotic',
    desc: 'Broad-spectrum amoxicillin capsules for bacterial infections.',
  },
  {
    icon: '🫀',
    name: 'CardioSante',
    category: 'Cardiovascular',
    desc: 'Advanced formula for blood pressure and heart health management.',
  },
  {
    icon: '🌿',
    name: 'VitaBoost Plus',
    category: 'Vitamins & Supplements',
    desc: 'Complete multivitamin complex for daily immune support.',
  },
  {
    icon: '🩹',
    name: 'PainEase Gel',
    category: 'Pain Relief',
    desc: 'Fast-acting topical analgesic for muscle and joint pain.',
  },
];

const whyUs = [
  {
    icon: '🔬',
    title: 'Research-Driven',
    desc: 'Every product is backed by rigorous clinical research and scientific innovation.',
  },
  {
    icon: '✅',
    title: 'Quality Certified',
    desc: 'ISO 9001 and GMP certified manufacturing facilities ensuring top-tier quality.',
  },
  {
    icon: '🌍',
    title: 'Global Reach',
    desc: 'Trusted by healthcare professionals and patients across 80+ countries worldwide.',
  },
  {
    icon: '❤️',
    title: 'Patient-Centered',
    desc: 'Our mission is improving lives through accessible, effective pharmaceutical care.',
  },
];

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Trusted Since 1999</span>
          <h1>
            Advancing Health Through
            <span className="hero-highlight"> Innovation</span>
          </h1>
          <p>
            Unisante Pharmaceuticals delivers world-class medicines and healthcare
            solutions — built on science, driven by compassion, and committed to
            improving lives globally.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
            <Link to="/about" className="btn btn-outline">Learn About Us</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">⚕️</div>
            <h3>WHO Compliant</h3>
            <p>All products meet international health standards</p>
          </div>
          <div className="hero-card hero-card-alt">
            <div className="hero-card-icon">🏆</div>
            <h3>Award Winning</h3>
            <p>Best Pharma Company 2023 — Global Health Awards</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item">
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-products">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Our Portfolio</span>
            <h2>Featured Products</h2>
            <p>Discover our range of high-quality pharmaceutical products trusted by healthcare professionals worldwide.</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product, i) => (
              <div key={i} className="product-card">
                <div className="product-icon">{product.icon}</div>
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <Link to="/products" className="product-link">View Details →</Link>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/products" className="btn btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Why Unisante</span>
            <h2>Our Commitment to Excellence</h2>
            <p>We combine cutting-edge science with a deep commitment to patient well-being.</p>
          </div>
          <div className="why-grid">
            {whyUs.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Partner With Us</h2>
          <p>Looking for a reliable pharmaceutical partner? Let's work together to bring better health solutions to your community.</p>
          <Link to="/contact" className="btn btn-white">Get In Touch</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
