import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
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
          <svg viewBox="0 0 100 70" width="38" height="27" className="logo-svg" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '4px' }}>
            <defs>
              <linearGradient id="logo-sun-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FF3E00" />
                <stop offset="50%" stopColor="#FF7300" />
                <stop offset="100%" stopColor="#FFAE00" />
              </linearGradient>
            </defs>
            <path 
              d="M 18 52 
                 C 12 50, 4 44, 10 39
                 C 14 42, 16 43, 17 41
                 C 11 31, 14 20, 23 26
                 C 21 16, 29 7, 36 15
                 C 33 21, 35 25, 39 23
                 C 37 12, 47 3, 52 10
                 C 49 18, 52 22, 56 20
                 C 56 9, 65 6, 68 12
                 C 65 19, 67 23, 71 21
                 C 72 13, 80 16, 81 22
                 C 77 26, 78 30, 83 28
                 C 82 36, 90 39, 88 47
                 C 82 45, 80 49, 74 52 Z" 
              fill="url(#logo-sun-grad)" 
            />
            <path d="M 22 51 A 18 18 0 0 1 70 51 Z" fill="url(#logo-sun-grad)" />
          </svg>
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
