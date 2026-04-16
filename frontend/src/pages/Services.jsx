import React from 'react';
import './Services.css';

const services = [
  {
    icon: '🔬',
    title: 'Research & Development',
    desc: 'Our R&D team works on cutting-edge drug formulations, novel delivery systems, and therapeutic innovations to address unmet medical needs.',
    features: ['Novel drug formulations', 'Clinical trials support', 'Bioequivalence studies', 'Regulatory submissions'],
  },
  {
    icon: '🏭',
    title: 'Contract Manufacturing',
    desc: 'We offer full-scale contract manufacturing services for pharmaceutical companies, leveraging our GMP-certified facilities and expertise.',
    features: ['Solid dosage forms', 'Liquid formulations', 'Semi-solid preparations', 'Sterile manufacturing'],
  },
  {
    icon: '📦',
    title: 'Packaging & Labeling',
    desc: 'Comprehensive packaging solutions including primary and secondary packaging, with full compliance to international regulatory standards.',
    features: ['Blister packaging', 'Bottle filling', 'Custom labeling', 'Serialization & track-trace'],
  },
  {
    icon: '🌍',
    title: 'Global Distribution',
    desc: 'Reliable pharmaceutical distribution network spanning 80+ countries, with cold-chain logistics and regulatory compliance expertise.',
    features: ['Cold-chain management', 'Customs clearance', 'Last-mile delivery', 'Inventory management'],
  },
  {
    icon: '📋',
    title: 'Regulatory Affairs',
    desc: 'Expert regulatory support for product registrations, dossier preparation, and compliance with FDA, EMA, and WHO guidelines.',
    features: ['Product registration', 'Dossier preparation', 'GMP audits', 'Pharmacovigilance'],
  },
  {
    icon: '🎓',
    title: 'Medical Training',
    desc: 'Professional training programs for healthcare providers on our products, therapeutic areas, and evidence-based prescribing practices.',
    features: ['CME programs', 'Product training', 'Therapeutic workshops', 'Online learning portal'],
  },
];

const certifications = [
  { icon: '🏅', name: 'WHO GMP', desc: 'World Health Organization Good Manufacturing Practice' },
  { icon: '🏅', name: 'ISO 9001:2015', desc: 'Quality Management Systems Certification' },
  { icon: '🏅', name: 'ISO 14001', desc: 'Environmental Management Systems' },
  { icon: '🏅', name: 'FDA Registered', desc: 'US Food and Drug Administration Registered Facility' },
];

function Services() {
  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <span className="page-badge-light">What We Offer</span>
        <h1>Our Services</h1>
        <p>
          From research and manufacturing to distribution and regulatory affairs —
          Unisante provides end-to-end pharmaceutical services.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-section">
        <div className="services-container">
          <div className="services-grid">
            {services.map((service, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul className="service-features">
                  {service.features.map((f, j) => (
                    <li key={j}>
                      <span className="check">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process-section">
        <div className="process-container">
          <div className="section-header">
            <span className="page-badge">How We Work</span>
            <h2>Our Process</h2>
            <p>A streamlined approach from inquiry to delivery.</p>
          </div>
          <div className="process-steps">
            {[
              { step: '01', title: 'Consultation', desc: 'We understand your needs and requirements through detailed consultation.' },
              { step: '02', title: 'Proposal', desc: 'Our team prepares a tailored proposal with timelines and specifications.' },
              { step: '03', title: 'Production', desc: 'Manufacturing begins under strict quality control and GMP standards.' },
              { step: '04', title: 'Delivery', desc: 'Products are delivered on time with full documentation and compliance.' },
            ].map((item, i) => (
              <div key={i} className="process-step">
                <div className="step-number">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="certs-section">
        <div className="certs-container">
          <div className="section-header">
            <span className="page-badge">Quality Assurance</span>
            <h2>Our Certifications</h2>
          </div>
          <div className="certs-grid">
            {certifications.map((cert, i) => (
              <div key={i} className="cert-card">
                <span className="cert-icon">{cert.icon}</span>
                <h4>{cert.name}</h4>
                <p>{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
