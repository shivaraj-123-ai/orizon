import React, { useRef, useState } from 'react';
import { ChevronRight, Play, Globe, ShoppingBag, Database, Shield, BarChart, Smartphone } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate normalized cursor coordinates (-1 to 1)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Scale rotation to max 20 degrees
    setCoords({ x: x * 30, y: -y * 30 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="glow-orb glow-purple hero-glow-1"></div>
      <div className="glow-orb glow-blue hero-glow-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-trust-line">
            Business Websites &bull; E-Commerce &bull; Web Applications
          </span>
          <h1 className="hero-title">
            WE BUILD WEBSITES <br />
            <span className="gradient-text">THAT SELL YOUR BUSINESS.</span>
          </h1>
          <p className="hero-desc">
            From high-converting business websites to powerful e-commerce stores and custom web applications — choose the level your business needs.
          </p>
          <div className="hero-ctas">
            <a href="#packages" className="btn btn-primary" onClick={(e) => scrollToSection(e, 'packages')}>
              Explore Our Work <ChevronRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary" onClick={(e) => scrollToSection(e, 'contact')}>
              Get a Free Quote
            </a>
          </div>
        </div>

        <div 
          className="hero-visual-wrapper"
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            className="hero-3d-scene"
            style={{
              transform: `perspective(1000px) rotateY(${coords.x}deg) rotateX(${coords.y}deg)`,
              transition: isHovered ? 'none' : 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* The Floating Browser Window Mock */}
            <div className="browser-mock glass-panel">
              <div className="browser-header">
                <div className="browser-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="browser-url">orizon.studio/project</div>
              </div>
              
              <div className="browser-body">
                <div className="mock-hero-strip"></div>
                <div className="mock-grid">
                  <div className="mock-card-wide"></div>
                  <div className="mock-card-narrow"></div>
                  <div className="mock-card-narrow"></div>
                </div>
              </div>
            </div>

            {/* Layered Floating UI Cards */}
            <div className="floating-ui-card ui-ecommerce floating-layer-1">
              <div className="ui-card-header">
                <ShoppingBag size={14} className="accent-text-blue" />
                <span>Sales Overview</span>
              </div>
              <div className="ui-card-val">&#8377;1,42,800</div>
              <div className="ui-card-indicator positive">+12.4% this week</div>
            </div>

            <div className="floating-ui-card ui-database floating-layer-2">
              <div className="ui-card-header">
                <Database size={14} className="accent-text-purple" />
                <span>API Status</span>
              </div>
              <div className="ui-db-lines">
                <div className="db-line success">GET /api/v1/projects 200 OK</div>
                <div className="db-line success">POST /api/v1/leads 201 OK</div>
              </div>
            </div>

            <div className="floating-ui-card ui-analytics floating-layer-3">
              <div className="ui-card-header">
                <BarChart size={14} className="accent-text-cyan" />
                <span>SEO Performance</span>
              </div>
              <div className="ui-seo-circle">
                <div className="circle-inner">100%</div>
              </div>
              <div className="ui-card-label">Perfect Core Web Vitals</div>
            </div>
            
            <div className="floating-badge badge-mobile">
              <Smartphone size={16} />
              <span>Responsive</span>
            </div>
            <div className="floating-badge badge-security">
              <Shield size={16} />
              <span>SSL Secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
