import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Packages from './components/Packages';
import PackageModal from './components/PackageModal';
import Comparison from './components/Comparison';
import Recommendation from './components/Recommendation';
import Technology from './components/Technology';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Track window scroll percentage for top indicator bar
  useEffect(() => {
    const handleScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollPercent((window.scrollY / scrollHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScrollProgress);
    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

  const handleOpenModal = (type) => {
    setActiveModal(type);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleStartProject = (budgetRange) => {
    // Close modal
    setActiveModal(null);
    // Set budget state to pass to Contact Form
    setSelectedBudget(budgetRange);
    
    // Smooth scroll to Contact section
    setTimeout(() => {
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = contactSec.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleResetBudget = () => {
    setSelectedBudget(null);
  };

  return (
    <div className="app-layout">
      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress" 
        style={{ width: `${scrollPercent}%` }}
      ></div>

      {/* Grid Overlay Background */}
      <div className="grid-background"></div>

      {/* Layout Components */}
      <Navbar />
      <Hero />
      <Trust />
      <Packages onOpenModal={handleOpenModal} />
      <Comparison />
      <Recommendation onSelectPackage={handleStartProject} />
      <Technology />
      <Process />
      <WhyUs />
      <Contact initialBudget={selectedBudget} onResetBudget={handleResetBudget} />
      <Footer />

      {/* Conditional Package Modal Overlay */}
      {activeModal && (
        <PackageModal 
          type={activeModal} 
          onClose={handleCloseModal} 
          onStartProject={handleStartProject} 
        />
      )}
    </div>
  );
}
