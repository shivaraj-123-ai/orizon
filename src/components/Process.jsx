import React, { useEffect, useRef, useState } from 'react';
import { Compass, Palette, Code, Cpu, ShieldCheck, Rocket } from 'lucide-react';
import './Process.css';

export default function Process() {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const stepCards = sectionRef.current.querySelectorAll('.process-card');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index'), 10);
            setVisibleSteps((prev) => {
              if (prev.includes(index)) return prev;
              return [...prev, index];
            });
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    stepCards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      num: '01',
      title: 'DISCOVER',
      subtitle: 'Understand business requirements',
      desc: 'We map out your business objectives, target audience, brand aesthetic, and feature roadmap to align on a strategy.',
      icon: <Compass size={24} />
    },
    {
      num: '02',
      title: 'DESIGN',
      subtitle: 'Create UI/UX direction',
      desc: 'Bespoke layouts, animations, typography, and wireframes are created to outline a high-end look and feel.',
      icon: <Palette size={24} />
    },
    {
      num: '03',
      title: 'DEVELOP',
      subtitle: 'Build the website/application',
      desc: 'Our developers bring the approved designs to life with clean, performant React/Next.js frontend systems.',
      icon: <Code size={24} />
    },
    {
      num: '04',
      title: 'INTEGRATE',
      subtitle: 'Connect APIs, forms, CMS or backend',
      desc: 'We integrate databases, content management boards, payment gateways, custom APIs, and analytics codes.',
      icon: <Cpu size={24} />
    },
    {
      num: '05',
      title: 'TEST',
      subtitle: 'Responsive, functional & speed testing',
      desc: 'Rigorous cross-device quality checks, load speed speed audits, and core web vitals fine-tuning to ensure 60fps.',
      icon: <ShieldCheck size={24} />
    },
    {
      num: '06',
      title: 'LAUNCH',
      subtitle: 'SEO, deployment and handover',
      desc: 'Final search engine meta injection, high-performance CDN deployment, and seamless system access handover.',
      icon: <Rocket size={24} />
    }
  ];

  return (
    <section ref={sectionRef} className="process-section" id="process">
      <div className="glow-orb glow-purple process-glow-1"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Roadmap</span>
          <h2 className="section-title">FROM IDEA TO LAUNCH</h2>
          <p className="section-subtitle">
            Our step-by-step custom engineering pipeline ensures a seamless, transparent development experience.
          </p>
        </div>

        <div className="process-timeline">
          <div className="timeline-connector-line"></div>
          
          <div className="process-grid">
            {steps.map((step, idx) => {
              const isVisible = visibleSteps.includes(idx);
              return (
                <div 
                  key={idx} 
                  className={`process-card glass-panel ${isVisible ? 'active' : ''}`}
                  data-index={idx}
                >
                  <div className="process-icon-bubble">
                    {step.icon}
                    <div className="bubble-glow-ring"></div>
                  </div>
                  
                  <div className="process-card-content">
                    <div className="process-step-num">{step.num}</div>
                    <h3 className="process-step-title">{step.title}</h3>
                    <h4 className="process-step-subtitle">{step.subtitle}</h4>
                    <p className="process-step-desc">{step.desc}</p>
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
