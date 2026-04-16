import React from 'react';
import './About.css';

const timeline = [
  { year: '1999', title: 'Founded', desc: 'Unisante Pharmaceuticals was established with a vision to make quality medicines accessible to all.' },
  { year: '2005', title: 'GMP Certification', desc: 'Achieved Good Manufacturing Practice certification, setting new quality benchmarks.' },
  { year: '2010', title: 'Global Expansion', desc: 'Expanded operations to 40+ countries across Asia, Africa, and Europe.' },
  { year: '2016', title: 'R&D Center Launch', desc: 'Opened our state-of-the-art research and development center focused on novel drug formulations.' },
  { year: '2020', title: 'ISO 9001:2015', desc: 'Received ISO 9001:2015 certification for our quality management systems.' },
  { year: '2023', title: 'Award of Excellence', desc: 'Recognized as Best Pharmaceutical Company at the Global Health Awards.' },
];

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'Chief Executive Officer', icon: '👩‍⚕️' },
  { name: 'Dr. James Okafor', role: 'Chief Scientific Officer', icon: '👨‍🔬' },
  { name: 'Ms. Priya Sharma', role: 'Head of Operations', icon: '👩‍💼' },
  { name: 'Dr. Carlos Rivera', role: 'Medical Director', icon: '👨‍⚕️' },
];

function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="page-badge">About Us</span>
          <h1>Healing Lives, Building Trust</h1>
          <p>
            For over 25 years, Unisante Pharmaceuticals has been at the forefront of
            pharmaceutical innovation — delivering safe, effective, and affordable
            medicines to patients around the world.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mv-section">
        <div className="mv-container">
          <div className="mv-card mission">
            <div className="mv-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To improve global health outcomes by developing, manufacturing, and
              distributing high-quality pharmaceutical products that are accessible,
              affordable, and effective for every patient.
            </p>
          </div>
          <div className="mv-card vision">
            <div className="mv-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>
              To be the world's most trusted pharmaceutical company — recognized for
              scientific excellence, ethical practices, and a relentless commitment
              to patient well-being.
            </p>
          </div>
          <div className="mv-card values">
            <div className="mv-icon">💎</div>
            <h3>Our Values</h3>
            <p>
              Integrity, innovation, quality, and compassion guide everything we do —
              from research and manufacturing to distribution and patient support.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="story-section">
        <div className="story-container">
          <div className="story-text">
            <span className="page-badge">Our Story</span>
            <h2>25 Years of Pharmaceutical Excellence</h2>
            <p>
              Founded in 1999 by a team of dedicated scientists and healthcare
              professionals, Unisante Pharmaceuticals began with a simple but
              powerful goal: to make life-saving medicines available to everyone,
              regardless of geography or economic status.
            </p>
            <p>
              Today, we operate state-of-the-art manufacturing facilities across
              three continents, with a portfolio of over 500 products spanning
              antibiotics, cardiovascular medicines, vitamins, dermatology, and more.
            </p>
            <p>
              Our team of 3,000+ dedicated professionals works tirelessly to ensure
              that every product that leaves our facilities meets the highest
              standards of quality, safety, and efficacy.
            </p>
          </div>
          <div className="story-stats">
            <div className="story-stat">
              <span>3,000+</span>
              <p>Employees Worldwide</p>
            </div>
            <div className="story-stat">
              <span>500+</span>
              <p>Products in Portfolio</p>
            </div>
            <div className="story-stat">
              <span>80+</span>
              <p>Countries Served</p>
            </div>
            <div className="story-stat">
              <span>15+</span>
              <p>Manufacturing Plants</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="timeline-container">
          <div className="section-header">
            <span className="page-badge">Our Journey</span>
            <h2>Milestones That Define Us</h2>
          </div>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="team-container">
          <div className="section-header">
            <span className="page-badge">Leadership</span>
            <h2>Meet Our Team</h2>
            <p>Experienced leaders driving innovation and excellence across every department.</p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{member.icon}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
