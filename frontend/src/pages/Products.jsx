import React, { useState } from 'react';
import './Products.css';

const categories = ['All', 'Antibiotics', 'Cardiovascular', 'Vitamins & Supplements', 'Pain Relief', 'Dermatology', 'Respiratory'];

const products = [
  { id: 1, name: 'UniAmox 500', category: 'Antibiotics', icon: '💊', desc: 'Broad-spectrum amoxicillin capsules for bacterial infections. Available in 250mg and 500mg.', form: 'Capsules', pack: '10 / 20 caps' },
  { id: 2, name: 'UniCiproflox', category: 'Antibiotics', icon: '💊', desc: 'Ciprofloxacin tablets for urinary tract and respiratory infections.', form: 'Tablets', pack: '10 tabs' },
  { id: 3, name: 'CardioSante 5mg', category: 'Cardiovascular', icon: '🫀', desc: 'Amlodipine-based antihypertensive for blood pressure management.', form: 'Tablets', pack: '30 tabs' },
  { id: 4, name: 'HeartGuard Plus', category: 'Cardiovascular', icon: '🫀', desc: 'Combination therapy for heart failure and hypertension management.', form: 'Tablets', pack: '28 tabs' },
  { id: 5, name: 'VitaBoost Plus', category: 'Vitamins & Supplements', icon: '🌿', desc: 'Complete multivitamin complex with minerals for daily immune support.', form: 'Tablets', pack: '30 / 60 tabs' },
  { id: 6, name: 'OmegaSante 1000', category: 'Vitamins & Supplements', icon: '🌿', desc: 'High-purity omega-3 fish oil capsules for cardiovascular and brain health.', form: 'Softgels', pack: '30 / 90 caps' },
  { id: 7, name: 'PainEase Gel', category: 'Pain Relief', icon: '🩹', desc: 'Fast-acting diclofenac topical gel for muscle and joint pain relief.', form: 'Gel', pack: '30g / 50g tube' },
  { id: 8, name: 'UniPara 500', category: 'Pain Relief', icon: '🩹', desc: 'Paracetamol tablets for fever and mild to moderate pain relief.', form: 'Tablets', pack: '20 tabs' },
  { id: 9, name: 'DermaSante Cream', category: 'Dermatology', icon: '🧴', desc: 'Hydrocortisone cream for eczema, dermatitis, and skin inflammation.', form: 'Cream', pack: '15g / 30g tube' },
  { id: 10, name: 'AcneClear Gel', category: 'Dermatology', icon: '🧴', desc: 'Benzoyl peroxide gel for acne treatment and prevention.', form: 'Gel', pack: '20g tube' },
  { id: 11, name: 'BreatheEasy Inhaler', category: 'Respiratory', icon: '🫁', desc: 'Salbutamol metered-dose inhaler for asthma and bronchospasm relief.', form: 'Inhaler', pack: '200 doses' },
  { id: 12, name: 'CoughSante Syrup', category: 'Respiratory', icon: '🫁', desc: 'Expectorant syrup for productive cough and chest congestion.', form: 'Syrup', pack: '100ml / 200ml' },
];

function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="products-page">
      {/* Hero */}
      <section className="products-hero">
        <span className="page-badge">Our Portfolio</span>
        <h1>Pharmaceutical Products</h1>
        <p>Explore our comprehensive range of high-quality medicines across multiple therapeutic areas.</p>
      </section>

      {/* Filters */}
      <section className="products-filters">
        <div className="filters-container">
          <input
            type="text"
            className="search-input"
            placeholder="🔍  Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-grid-section">
        <div className="products-grid-container">
          {filtered.length === 0 ? (
            <div className="no-results">
              <p>No products found. Try a different search or category.</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-card-icon">{product.icon}</div>
                  <span className="product-cat-badge">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <div className="product-meta">
                    <span>📋 {product.form}</span>
                    <span>📦 {product.pack}</span>
                  </div>
                  <button className="product-enquire-btn">Enquire Now</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      <section className="products-note">
        <div className="note-container">
          <span>⚕️</span>
          <p>
            All Unisante products are manufactured under strict GMP guidelines and comply with
            WHO and international regulatory standards. Please consult a healthcare professional
            before use.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Products;
