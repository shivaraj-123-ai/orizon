import React, { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import './Comparison.css';

export default function Comparison() {
  const [activeTab, setActiveTab] = useState('basic');

  const rows = [
    { name: 'Website Type', basic: 'Business Website', standard: 'Custom Multi-Page', premium: 'Web App / E-Comm' },
    { name: 'Number of Pages', basic: '5-6 Pages', standard: 'Custom Multi-Page', premium: 'Unlimited Pages' },
    { name: 'Responsive Design', basic: true, standard: true, premium: true },
    { name: 'Contact Integration', basic: true, standard: true, premium: true },
    { name: 'Service Catalog', basic: false, standard: true, premium: true },
    { name: 'Blog / CMS', basic: false, standard: true, premium: true },
    { name: 'Analytics', basic: 'Basic Setup', standard: 'Google Analytics', premium: 'Custom Tracker Dashboard' },
    { name: 'SEO', basic: 'Basic SEO', standard: 'Advanced SEO', premium: 'Premium Custom Strategy' },
    { name: 'E-Commerce', basic: false, standard: 'Add-on option', premium: true },
    { name: 'Booking System', basic: false, standard: 'Add-on option', premium: true },
    { name: 'Dashboard', basic: false, standard: false, premium: true },
    { name: 'Backend', basic: false, standard: false, premium: true },
    { name: 'Database', basic: false, standard: false, premium: true },
    { name: 'API Integration', basic: false, standard: 'Third-party APIs', premium: 'Custom APIs & Backend' },
    { name: 'Authentication', basic: false, standard: false, premium: true }
  ];

  const renderCell = (val) => {
    if (val === true) return <div className="cell-check"><Check size={16} /></div>;
    if (val === false) return <div className="cell-minus"><Minus size={16} /></div>;
    return <span className="cell-text">{val}</span>;
  };

  return (
    <section className="comparison-section" id="difference">
      <div className="glow-orb glow-blue comparison-glow"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Comparison Matrix</span>
          <h2 className="section-title">WHAT'S THE DIFFERENCE?</h2>
          <p className="section-subtitle">
            An in-depth breakdown of features, technical deliverables, and capabilities across each package.
          </p>
        </div>

        {/* Desktop Comparison Table */}
        <div className="comparison-table-wrapper glass-panel">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="feature-column">Features</th>
                <th>BASIC</th>
                <th className="popular-column-header">STANDARD</th>
                <th>PREMIUM</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx}>
                  <td className="feature-name">{row.name}</td>
                  <td>{renderCell(row.basic)}</td>
                  <td className="popular-column-cell">{renderCell(row.standard)}</td>
                  <td>{renderCell(row.premium)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View: Comparison Stack/Tabs */}
        <div className="comparison-mobile-tabs">
          <div className="tab-buttons glass-panel">
            <button 
              className={`tab-btn ${activeTab === 'basic' ? 'active-basic' : ''}`}
              onClick={() => setActiveTab('basic')}
            >
              BASIC
            </button>
            <button 
              className={`tab-btn ${activeTab === 'standard' ? 'active-standard' : ''}`}
              onClick={() => setActiveTab('standard')}
            >
              STANDARD
            </button>
            <button 
              className={`tab-btn ${activeTab === 'premium' ? 'active-premium' : ''}`}
              onClick={() => setActiveTab('premium')}
            >
              PREMIUM
            </button>
          </div>

          <div className="mobile-feature-cards-stack">
            {rows.map((row, idx) => {
              const activeVal = row[activeTab];
              return (
                <div key={idx} className="mobile-comparison-card glass-panel">
                  <span className="mobile-feature-label">{row.name}</span>
                  <div className="mobile-feature-value">
                    {renderCell(activeVal)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
