import React from 'react';
import { Cpu, Terminal, Database, Shield, Globe, Award, HelpCircle } from 'lucide-react';
import './Technology.css';

export default function Technology() {
  const techs = [
    { name: 'HTML5', cat: 'frontend' },
    { name: 'CSS3', cat: 'frontend' },
    { name: 'JavaScript', cat: 'frontend' },
    { name: 'React', cat: 'frontend' },
    { name: 'Next.js', cat: 'frontend' },
    { name: 'Node.js', cat: 'backend' },
    { name: 'MongoDB', cat: 'database' },
    { name: 'PostgreSQL', cat: 'database' },
    { name: 'Shopify', cat: 'ecommerce' },
    { name: 'GitHub', cat: 'tools' },
    { name: 'Vercel', cat: 'deployment' },
    { name: 'Google Analytics', cat: 'analytics' }
  ];

  return (
    <section className="tech-section" id="tech">
      <div className="glow-orb glow-cyan tech-glow-1"></div>
      <div className="glow-orb glow-purple tech-glow-2"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Ecosystem</span>
          <h2 className="section-title">BUILT WITH MODERN TECHNOLOGY</h2>
          <p className="section-subtitle">
            We write clean, semantic code using robust systems. No templates, no bloat.
          </p>
        </div>

        <div className="tech-cloud">
          {techs.map((tech, idx) => (
            <div 
              key={idx} 
              className={`tech-badge glass-panel tech-badge-float-${(idx % 3) + 1}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="tech-badge-dot"></div>
              <span className="tech-badge-name">{tech.name}</span>
            </div>
          ))}
        </div>

        <div className="tech-footer-disclaimer">
          <HelpCircle size={14} />
          <span>Technology stack is selected according to project requirements.</span>
        </div>
      </div>
    </section>
  );
}
