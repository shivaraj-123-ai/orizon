import React from 'react';
import { Palette, Smartphone, TrendingUp, Sparkles } from 'lucide-react';
import './WhyUs.css';

export default function WhyUs() {
  const cards = [
    {
      title: "Custom Design",
      desc: "No templates. Every single line of code and user interface layout is designed from scratch around your brand guidelines.",
      icon: <Palette size={20} className="why-icon-purple" />
    },
    {
      title: "Mobile First",
      desc: "Over 60% of web traffic is mobile. We design mobile-first layouts so you capture every lead, call, and interaction.",
      icon: <Smartphone size={20} className="why-icon-blue" />
    },
    {
      title: "Conversion Focused",
      desc: "A beautiful website is useless if it does not sell. We structure layouts specifically to guide visitors to take action.",
      icon: <TrendingUp size={20} className="why-icon-cyan" />
    },
    {
      title: "Scalable Systems",
      desc: "Start with a clean business website. When you are ready, upgrade to custom e-commerce or client dashboards seamlessly.",
      icon: <Sparkles size={20} className="why-icon-purple" />
    }
  ];

  return (
    <section className="why-section" id="about">
      <div className="glow-orb glow-blue why-glow-1"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Value Proposition</span>
          <h2 className="section-title">WHY WORK WITH US</h2>
          <p className="section-subtitle">
            We operate at the intersection of aesthetic layout engineering and marketing strategy.
          </p>
        </div>

        <div className="why-grid">
          {cards.map((card, idx) => (
            <div key={idx} className="why-card glass-panel">
              <div className="why-icon-box">
                {card.icon}
              </div>
              <h3 className="why-card-title">{card.title}</h3>
              <p className="why-card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
