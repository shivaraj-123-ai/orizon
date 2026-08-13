import React from 'react';
import { Check, Sparkles, Zap, Shield, Flame } from 'lucide-react';
import './Packages.css';

export default function Packages({ onOpenModal }) {
  const packagesList = [
    {
      type: 'basic',
      title: 'BASIC',
      price: '₹20,000',
      desc: 'Everything a small business needs to establish a professional online presence.',
      features: [
        'Responsive Business Website',
        'Up to 5–6 Pages',
        'WhatsApp / Call / Maps Integration',
        'Basic SEO + Deployment'
      ],
      ctaText: 'Explore Basic',
      icon: <Zap size={24} className="package-icon-basic" />,
      popular: false,
      glowColor: 'var(--accent-blue-glow)',
      borderColor: 'rgba(240, 152, 25, 0.2)'
    },
    {
      type: 'standard',
      title: 'STANDARD',
      price: '₹25,000',
      desc: 'For growing businesses that need a stronger digital presence, richer content and more functionality.',
      features: [
        'Custom Multi-Page Website',
        'Services / Portfolio / Catalog',
        'Forms + Blog/CMS + Integrations',
        'SEO + Analytics + Deployment'
      ],
      ctaText: 'Explore Standard',
      icon: <Flame size={24} className="package-icon-standard" />,
      popular: true,
      glowColor: 'var(--accent-purple-glow)',
      borderColor: 'rgba(255, 81, 47, 0.4)'
    },
    {
      type: 'premium',
      title: 'PREMIUM',
      price: '₹30,000+',
      desc: 'For businesses that need advanced functionality, e-commerce, dashboards, booking systems or custom web applications.',
      features: [
        'Advanced Custom UI / Web App',
        'E-Commerce / Dashboard / Booking',
        'Backend + Database + API Integrations',
        'Advanced SEO + Security + Analytics'
      ],
      ctaText: 'Explore Premium',
      icon: <Shield size={24} className="package-icon-premium" />,
      popular: false,
      glowColor: 'var(--accent-cyan-glow)',
      borderColor: 'rgba(255, 189, 46, 0.2)'
    }
  ];

  return (
    <section className="packages-section" id="packages">
      <div className="glow-orb glow-purple packages-glow-1"></div>
      <div className="glow-orb glow-cyan packages-glow-2"></div>

      <div className="container">
        <div className="section-header">
          <span className="section-tag">Pricing Plans</span>
          <h2 className="section-title">CHOOSE YOUR LEVEL</h2>
          <p className="section-subtitle">
            Whether you need a simple online presence or a complete digital platform, we have a package built for your business.
          </p>
        </div>

        <div className="packages-grid">
          {packagesList.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`package-card glass-panel ${pkg.popular ? 'popular-card' : ''}`}
              style={{
                '--card-glow': pkg.glowColor,
                '--card-border-glow': pkg.borderColor
              }}
            >
              {pkg.popular && (
                <div className="popular-badge">
                  <Sparkles size={12} /> MOST POPULAR
                </div>
              )}
              
              <div className="package-card-header">
                <div className="package-icon-box">
                  {pkg.icon}
                </div>
                <h3 className="package-title">{pkg.title}</h3>
                <div className="package-price">{pkg.price}</div>
                <p className="package-desc">{pkg.desc}</p>
              </div>

              <div className="package-features-list">
                {pkg.features.map((feature, fIdx) => (
                  <div key={fIdx} className="package-feature-item">
                    <div className="feature-check-icon">
                      <Check size={14} />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className={`btn ${pkg.popular ? 'btn-primary' : 'btn-secondary'} package-card-cta`}
                onClick={() => onOpenModal(pkg.type)}
              >
                {pkg.ctaText}
              </button>
              
              <div className="card-border-glow-overlay"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
