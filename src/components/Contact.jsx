import React, { useState, useEffect } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

export default function Contact({ initialBudget, onResetBudget }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    need: 'Business Website',
    budget: '₹20,000 – ₹25,000',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Sync budget from packages modal selection
  useEffect(() => {
    if (initialBudget) {
      setFormData((prev) => ({ ...prev, budget: initialBudget }));
      // Set corresponding project type based on budget
      let projectNeed = 'Business Website';
      if (initialBudget === '₹30,000+') projectNeed = 'Web Application';
      setFormData((prev) => ({ ...prev, budget: initialBudget, need: projectNeed }));
      onResetBudget();
    }
  }, [initialBudget, onResetBudget]);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Trigger WhatsApp redirection with pre-filled enquiry details
      const whatsappNumber = '918147311168';
      const text = `Hi Orizon Media, I would like to submit an enquiry:
- Name: ${formData.name}
- Business Name: ${formData.businessName || 'N/A'}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Project Type: ${formData.need}
- Budget Range: ${formData.budget}
- Message: ${formData.message}`;
      
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, '_blank');

      // Set submission status and reset form
      setSubmitted(true);
      setFormData({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        need: 'Business Website',
        budget: '₹20,000 – ₹25,000',
        message: ''
      });
    }
  };

  const handleWorkScroll = (e) => {
    e.preventDefault();
    const element = document.getElementById('packages');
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
    <section className="contact-section" id="contact">
      <div className="glow-orb glow-purple contact-glow-1"></div>
      <div className="glow-orb glow-cyan contact-glow-2"></div>

      {/* Dramatic Final CTA Section */}
      <div className="container final-cta-container">
        <div className="final-cta-box glass-panel">
          <h2 className="final-cta-title">YOUR BUSINESS DESERVES<br /><span className="gradient-text">A BETTER WEBSITE.</span></h2>
          <p className="final-cta-desc">
            READY TO BUILD YOUR WEBSITE? Choose your level. Tell us your idea. We'll take care of the rest.
          </p>
          <div className="final-cta-actions">
            <a href="#contact" className="btn btn-primary">Start Your Project</a>
            <a href="#packages" className="btn btn-secondary" onClick={handleWorkScroll}>View Our Work</a>
          </div>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-info-panel">
          <span className="section-tag">Get in Touch</span>
          <h2 className="contact-title">TELL US WHAT YOU'RE BUILDING</h2>
          <p className="contact-desc">
            Submit your project details and we will recommend the best solution structured specifically for your conversion goals.
          </p>

          <div className="contact-details-list">
            <a href="mailto:YOUR_EMAIL" className="contact-detail-item glass-panel">
              <div className="detail-icon">
                <Mail size={18} />
              </div>
              <div className="detail-text">
                <span className="detail-label">Email Us</span>
                <span className="detail-val">YOUR_EMAIL</span>
              </div>
            </a>

            <a href="https://wa.me/918147311168" target="_blank" rel="noopener noreferrer" className="contact-detail-item glass-panel">
              <div className="detail-icon">
                <MessageSquare size={18} />
              </div>
              <div className="detail-text">
                <span className="detail-label">WhatsApp Us</span>
                <span className="detail-val">+91 81473 11168</span>
              </div>
            </a>

            <a href="tel:+918147311168" className="contact-detail-item glass-panel">
              <div className="detail-icon">
                <Phone size={18} />
              </div>
              <div className="detail-text">
                <span className="detail-label">Call Support</span>
                <span className="detail-val">+91 81473 11168</span>
              </div>
            </a>
          </div>
        </div>

        {/* Lead Form */}
        <div className="contact-form-panel glass-panel">
          {submitted ? (
            <div className="form-success-state">
              <CheckCircle size={56} className="success-icon" />
              <h3>Enquiry Sent Successfully!</h3>
              <p>Thank you for reaching out. We will review your project requirements and get back to you within 24 hours.</p>
              <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="project-enquiry-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="John Doe"
                    value={formData.name} 
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="businessName">Business Name</label>
                  <input 
                    type="text" 
                    id="businessName" 
                    name="businessName" 
                    placeholder="Acme Corp"
                    value={formData.businessName} 
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder="john@example.com"
                    value={formData.email} 
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    placeholder="+91 98765 43210"
                    value={formData.phone} 
                    onChange={handleChange}
                    className={errors.phone ? 'input-error' : ''}
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="need">What do you need?</label>
                  <div className="select-wrapper">
                    <select id="need" name="need" value={formData.need} onChange={handleChange}>
                      <option value="Business Website">Business Website</option>
                      <option value="Online Store">Online Store (E-Commerce)</option>
                      <option value="Web Application">Web Application</option>
                      <option value="Custom Project">Custom Project / Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="budget">Budget Range</label>
                  <div className="select-wrapper">
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="Under ₹20,000">Under ₹20,000 (Basic Website - ₹20,000)</option>
                      <option value="₹20,000 – ₹25,000">₹20,000 – ₹25,000 (Standard Website - ₹25,000)</option>
                      <option value="₹25,000 – ₹30,000">₹25,000 – ₹30,000 (Premium Website - ₹30,000)</option>
                      <option value="₹30,000+">₹30,000+ (Custom / Advanced Apps)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Project Description *</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  placeholder="Tell us about your project features, desired launch date, or specific goals..."
                  value={formData.message} 
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                ></textarea>
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn">
                Send Enquiry <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
