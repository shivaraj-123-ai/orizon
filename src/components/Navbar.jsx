import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import logo from '../assets/logo.png';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // navbar height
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
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#" className="navbar-logo" onClick={(e) => handleLinkClick(e, 'hero')}>
          <img src={logo} alt="Orizon Logo" className="logo-svg" width="50" height="27" style={{ marginRight: '4px', objectFit: 'contain' }} />
          <span className="logo-text-orizon">ORIZON</span>
          <span className="logo-text-media">MEDIA</span>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <a href="#work" onClick={(e) => handleLinkClick(e, 'work')}>Work</a>
          <a href="#packages" onClick={(e) => handleLinkClick(e, 'packages')}>Packages</a>
          <a href="#process" onClick={(e) => handleLinkClick(e, 'process')}>Process</a>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>Why Us</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a>
        </div>

        <div className="navbar-cta-wrapper">
          <a href="#contact" className="btn btn-secondary navbar-cta" onClick={(e) => handleLinkClick(e, 'contact')}>
            Get a Quote
          </a>
        </div>

        {/* Mobile menu button */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <div className="mobile-menu-links">
          <a href="#work" onClick={(e) => handleLinkClick(e, 'work')}>Work</a>
          <a href="#packages" onClick={(e) => handleLinkClick(e, 'packages')}>Packages</a>
          <a href="#process" onClick={(e) => handleLinkClick(e, 'process')}>Process</a>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>Why Us</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a>
          <a href="#contact" className="btn btn-primary mobile-cta" onClick={(e) => handleLinkClick(e, 'contact')}>
            Get a Quote
          </a>
        </div>
      </div>
    </nav>
  );
}
