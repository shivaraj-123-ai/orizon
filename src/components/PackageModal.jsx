import React, { useEffect } from 'react';
import { X, ExternalLink, ArrowRight, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import './PackageModal.css';

export default function PackageModal({ type, onClose, onStartProject }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!type) return null;

  const dataMap = {
    basic: {
      title: 'BASIC — PROFESSIONAL ONLINE PRESENCE',
      price: '₹20,000',
      desc: 'Perfect for small businesses, local services, restaurants, salons, gyms, professionals and personal brands.',
      cta: 'Start Your Project',
      budgetRange: 'Under ₹20,000',
      stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'Basic SEO'],
      features: [
        {
          title: 'Responsive Business Website',
          desc: 'Modern mobile-first website designed and tested for flawless display on every screen size.'
        },
        {
          title: '5–6 Core Pages',
          desc: 'Complete layout including Home, About, Services, Gallery, and Contact pages.'
        },
        {
          title: 'Customer Contact Integration',
          desc: 'Quick connection channels like WhatsApp click-to-chat, direct calling, and Google Maps location.'
        },
        {
          title: 'Basic SEO + Deployment',
          desc: 'Search-friendly semantic structure, metadata setup, speed optimization, and launch on high-speed hosting.'
        }
      ],
      work: [
        {
          name: 'Om Sweets & Bakery',
          url: 'https://om-sweets-3d-wonder.lovable.app/',
          category: 'Bakery & E-Commerce Reference',
          img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'The Workout Zone 2.0',
          url: 'https://screenshot-magic-099.lovable.app/',
          category: 'Fitness Center Showcase',
          img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Premium Car Care',
          url: 'https://premiumcarcare.store/',
          category: 'Automotive Services Site',
          img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Nexora Digitals',
          url: 'https://www.thenexoradigitals.in/',
          category: 'Marketing Portfolio',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
        }
      ]
    },
    standard: {
      title: 'STANDARD — GROW YOUR DIGITAL PRESENCE',
      price: '₹25,000',
      desc: 'Perfect for growing businesses, agencies, startups, professional services and established brands.',
      cta: 'Build My Business Website',
      budgetRange: '₹20,000 – ₹25,000',
      stack: ['React', 'Next.js', 'JavaScript', 'Headless CMS', 'REST APIs', 'Google Analytics', 'Advanced SEO'],
      features: [
        {
          title: 'Custom Multi-Page Website',
          desc: 'Premium UI/UX layout crafted specifically around your unique brand direction and target audience.'
        },
        {
          title: 'Services / Portfolio / Catalog',
          desc: 'Structured cataloging and showcase panels to present your products, projects, and work elegantly.'
        },
        {
          title: 'Forms + Blog/CMS + Integrations',
          desc: 'Dynamic lead forms, interactive blog setups (CMS) for content self-management, and newsletter integrations.'
        },
        {
          title: 'SEO + Analytics + Deployment',
          desc: 'In-depth on-page SEO optimization, Google Analytics dashboard integration, and CDN-backed Vercel/Netlify launch.'
        }
      ],
      work: [
        {
          name: 'Design Digital Hub',
          url: 'https://designdigitalhub.com/',
          category: 'Creative Agency Portal',
          img: '/design-digital-hub-banner.png'
        },
        {
          name: 'Lucky Home Loans',
          url: 'https://luckyhomeloans.com/',
          category: 'Finance & Loan Solutions',
          img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'The Headline House',
          url: 'https://www.theheadlinehouse.in/',
          category: 'Digital Publishing Portal',
          img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Btrue Media',
          url: 'https://btrue-media.com/',
          category: 'Media Production Hub',
          img: '/btrue-media-banner.jpg'
        }
      ]
    },
    premium: {
      title: 'PREMIUM — BUILD SOMETHING POWERFUL',
      price: '₹30,000+',
      desc: 'This is for businesses that need more than a website — they need a digital product. Custom web applications, e-commerce networks, dashboards, and booking portals.',
      cta: 'Build My Digital Product',
      budgetRange: '₹30,000+',
      stack: [
        'React / Next.js',
        'Node.js',
        'APIs',
        'MongoDB / PostgreSQL',
        'Shopify / Custom E-Comm',
        'Authentication',
        'Advanced Analytics',
        'Cloud Deployment'
      ],
      features: [
        {
          title: 'Advanced Custom UI / Web Application',
          desc: 'High-fidelity bespoke visuals and frontend app logic utilizing state-of-the-art interactive systems.'
        },
        {
          title: 'E-Commerce / Dashboard / Booking System',
          desc: 'Full-featured checkout networks, client analytics portals, customer accounts, and online scheduling dashboards.'
        },
        {
          title: 'Backend + Database + API Integration',
          desc: 'Robust custom API servers, database schemas, automated email alerts, and payment processors.'
        },
        {
          title: 'Advanced SEO + Security + Analytics',
          desc: 'Hardened cloud servers, SSL management, DDoS defense setup, SEO audits, and tailored conversion tracking dashboards.'
        }
      ],
      work: [
        {
          name: 'Obvi India',
          url: 'https://myobvi.in/',
          category: 'Modern D2C Store Reference',
          img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Dosch',
          url: 'https://mydosch.com/',
          category: 'Tech Brand E-Commerce',
          img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Nandagiri Pure Harvest',
          url: 'https://nandagiri-pure-harvest.vercel.app/',
          category: 'Organic E-Commerce & Platform',
          img: '/nandagiri-banner.jpg'
        },
        {
          name: 'CricketIQ',
          url: 'https://cricket-iq.vercel.app/',
          category: 'Bespoke Analytics Platform',
          img: '/cricket-iq-banner.png'
        }
      ]
    }
  };

  const pkg = dataMap[type];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-body-scroll">
          {/* Header */}
          <div className="modal-header">
            <span className="modal-tag">Detailed Package Experience</span>
            <h2 className="modal-title">{pkg.title}</h2>
            <div className="modal-price-box">
              <span className="price-label">Investment:</span>
              <span className="price-value">{pkg.price}</span>
            </div>
            <p className="modal-desc">{pkg.desc}</p>
          </div>

          <hr className="modal-divider" />

          {/* Grid: What We Provide */}
          <div className="modal-section">
            <h3 className="modal-sec-title">WHAT WE PROVIDE</h3>
            <div className="modal-features-grid">
              {pkg.features.map((feature, idx) => (
                <div key={idx} className="modal-feature-card glass-panel">
                  <div className="feature-card-title-row">
                    <CheckCircle2 size={18} className="feature-check-circle" />
                    <h4>{feature.title}</h4>
                  </div>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Strip */}
          <div className="modal-section">
            <h3 className="modal-sec-title">TYPICAL STACK</h3>
            <div className="modal-stack-strip">
              {pkg.stack.map((tech, idx) => (
                <span key={idx} className="stack-badge">{tech}</span>
              ))}
            </div>
          </div>

          {/* Portfolio / Examples */}
          <div className="modal-section">
            <h3 className="modal-sec-title">OUR {type.toUpperCase()}-LEVEL WORK</h3>
            <p className="sec-desc-hint">The following links are live reference websites built or showcased at this level:</p>
            <div className="modal-work-grid">
              {pkg.work.map((project, idx) => (
                <div key={idx} className="project-card glass-panel">
                  <div className="project-image-wrapper">
                    <img src={project.img} alt={project.name} className="project-image" />
                    <div className="project-image-overlay"></div>
                  </div>
                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h4 className="project-title-name">{project.name}</h4>
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-secondary project-view-btn"
                    >
                      View Live Website <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Call to Action */}
          <div className="modal-bottom-cta glass-panel">
            <div className="cta-left">
              <h4>Want something similar?</h4>
              <p>Let's map out your project details and launch your platform.</p>
            </div>
            <button 
              className="btn btn-primary cta-btn"
              onClick={() => onStartProject(pkg.budgetRange)}
            >
              {pkg.cta} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
