import React, { useEffect, useRef, useState } from 'react';
import { Layers, Smartphone, Sparkles, Target } from 'lucide-react';
import './Trust.css';

export default function Trust() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: <Layers size={20} className="stat-icon-purple" />,
      title: "12+ Website Concepts",
      desc: "Unique layout directions structured for absolute clarity."
    },
    {
      icon: <Sparkles size={20} className="stat-icon-blue" />,
      title: "3 Development Levels",
      desc: "Tailored options built specifically to scale with your size."
    },
    {
      icon: <Smartphone size={20} className="stat-icon-cyan" />,
      title: "Responsive by Design",
      desc: "Pixel-perfect performance matching any mobile screen size."
    },
    {
      icon: <Target size={20} className="stat-icon-purple" />,
      title: "Built for Conversion",
      desc: "Strategic UI layouts crafted to convert traffic into enquiries."
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className={`trust-section ${isVisible ? 'visible' : ''}`}
      id="work"
    >
      <div className="container">
        <div className="trust-header">
          <span className="section-tag">Philosophy</span>
          <h2 className="trust-title">
            ONE BUSINESS. <br />
            ONE WEBSITE. <br />
            <span className="accent-text">BUILT AROUND YOUR GOALS.</span>
          </h2>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card glass-panel"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <h3 className="stat-card-title">{stat.title}</h3>
              <p className="stat-card-desc">{stat.desc}</p>
              <div className="stat-card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
