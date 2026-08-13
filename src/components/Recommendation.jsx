import React, { useState } from 'react';
import { HelpCircle, ArrowRight, RefreshCw, Zap, Flame, Shield, Sparkles } from 'lucide-react';
import './Recommendation.css';

export default function Recommendation({ onSelectPackage }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [recommendation, setRecommendation] = useState(null);

  const questions = [
    {
      id: 1,
      text: "What type of project are you building?",
      options: [
        { label: "Business Website", value: "business" },
        { label: "Online Store / Shop", value: "ecommerce" },
        { label: "Custom App / Portal", value: "webapp" }
      ]
    },
    {
      id: 2,
      text: "What size is your business or brand?",
      options: [
        { label: "Local Business / Personal Brand", value: "small" },
        { label: "Growing Startup / Professional Agency", value: "growing" },
        { label: "Established Platform / Enterprise", value: "large" }
      ]
    },
    {
      id: 3,
      text: "What is your main required capability?",
      options: [
        { label: "Basic Contact Forms & Info", value: "basic_features" },
        { label: "Product Catalogs & Content Blogs (CMS)", value: "standard_features" },
        { label: "Dashboard, Database, & User Login", value: "premium_features" }
      ]
    }
  ];

  const handleSelectOption = (value) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    // Scoring logic:
    // If they choose E-Commerce or WebApp -> PREMIUM
    // If they choose large business -> PREMIUM
    // If they choose standard features -> STANDARD
    // If they choose basic features + business website + small business -> BASIC
    // Otherwise calculate a balance:
    const q1 = finalAnswers[0];
    const q2 = finalAnswers[1];
    const q3 = finalAnswers[2];

    if (q1 === 'ecommerce' || q1 === 'webapp' || q2 === 'large' || q3 === 'premium_features') {
      setRecommendation({
        tier: 'PREMIUM',
        price: '₹30,000+',
        icon: <Shield size={32} className="rec-icon-premium" />,
        reason: "Since you require advanced functionalities (e-commerce, custom app, databases, or enterprise scale), our Premium tier will provide a complete, robust, secure digital ecosystem.",
        budgetRange: '₹30,000+'
      });
    } else if (q1 === 'business' && q2 === 'growing' || q3 === 'standard_features') {
      setRecommendation({
        tier: 'STANDARD',
        price: '₹25,000',
        icon: <Flame size={32} className="rec-icon-standard" />,
        reason: "A Standard package fits your growing agency or startup perfectly. It will feature custom layouts, dynamic portfolio showcases, CMS blogging, and Google Analytics tracking.",
        budgetRange: '₹20,000 – ₹25,000'
      });
    } else {
      setRecommendation({
        tier: 'BASIC',
        price: '₹20,000',
        icon: <Zap size={32} className="rec-icon-basic" />,
        reason: "Your requirements align perfectly with our Basic package. It delivers a fast, mobile-friendly landing page with contact integration, perfect for establishing local brand presence.",
        budgetRange: 'Under ₹20,000'
      });
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setRecommendation(null);
  };

  const handleActionClick = () => {
    if (recommendation) {
      onSelectPackage(recommendation.budgetRange);
    }
  };

  return (
    <section className="recommendation-section" id="quiz">
      <div className="glow-orb glow-purple rec-glow"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Interactive Selector</span>
          <h2 className="section-title">NOT SURE WHICH PACKAGE YOU NEED?</h2>
          <p className="section-subtitle">
            Answer a few quick questions to identify the ideal development tier for your goals.
          </p>
        </div>

        <div className="rec-box-wrapper">
          <div className="rec-card glass-panel">
            {!recommendation ? (
              <div className="quiz-container">
                <div className="quiz-progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>

                <div className="quiz-step-indicator">
                  Step {currentStep + 1} of {questions.length}
                </div>

                <h3 className="quiz-question">{questions[currentStep].text}</h3>

                <div className="quiz-options">
                  {questions[currentStep].options.map((opt, oIdx) => (
                    <button 
                      key={oIdx} 
                      className="quiz-opt-btn glass-panel"
                      onClick={() => handleSelectOption(opt.value)}
                    >
                      <span>{opt.label}</span>
                      <ArrowRight size={16} className="opt-arrow" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="result-container">
                <div className="result-header">
                  <Sparkles size={24} className="sparkle-anim" />
                  <span className="result-tag">Recommended Package</span>
                </div>

                <div className="result-tier-box">
                  <div className="result-icon-frame">
                    {recommendation.icon}
                  </div>
                  <div className="tier-info">
                    <h3 className="tier-name">{recommendation.tier}</h3>
                    <div className="tier-price">{recommendation.price}</div>
                  </div>
                </div>

                <p className="result-reason">{recommendation.reason}</p>

                <div className="result-actions">
                  <button 
                    className="btn btn-primary action-cta"
                    onClick={handleActionClick}
                  >
                    Select this Package <ArrowRight size={16} />
                  </button>
                  <button 
                    className="btn btn-secondary action-reset"
                    onClick={handleReset}
                  >
                    <RefreshCw size={14} /> Restart Quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
