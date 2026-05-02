import React from 'react';
import { MapPin, Phone, Mail, Camera, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
  };

  return (
    <div className="contact-page">
      <div className="contact-header fade-up">
        <div className="container text-center">
          <h1 className="heading-1 mb-4">Get in Touch</h1>
          <p className="text-lead mx-auto" style={{maxWidth: '600px'}}>
            Have questions about our products or your baby's nutrition? We're here to help. Reach out to us directly or drop a message below.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          <div className="contact-info fade-up" style={{animationDelay: '0.1s'}}>
            <h2 className="heading-2 mb-6">Contact Information</h2>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} color="var(--color-green-dark)" /></div>
                <div>
                  <h4>Location</h4>
                  <p>Andhra Pradesh, India</p>
                  <p className="text-light text-sm">We deliver across India</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Phone size={24} color="var(--color-green-dark)" /></div>
                <div>
                  <h4>WhatsApp & Phone</h4>
                  <p>+91 9440037603</p>
                  <p className="text-light text-sm">For orders and support</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Clock size={24} color="var(--color-green-dark)" /></div>
                <div>
                  <h4>Support Timings</h4>
                  <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-light text-sm">Sunday closed</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><Mail size={24} color="var(--color-green-dark)" /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@kiwiandco.in</p>
                </div>
              </div>
            </div>

            <div className="social-links mt-8">
              <h4 className="mb-4">Follow our journey</h4>
              <a href="#" className="social-btn">
                <Camera size={20} /> @kiwiandco
              </a>
            </div>
            
            <button 
              className="btn btn-whatsapp w-full mt-8"
              onClick={() => window.open('https://wa.me/919440037603', '_blank')}
            >
              Chat on WhatsApp
            </button>
          </div>

          <div className="contact-form-container fade-up" style={{animationDelay: '0.2s'}}>
            <h2 className="heading-2 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" required placeholder="Jane Doe" />
              </div>
              
              <div className="form-group">
                <label>Phone Number (Optional)</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required placeholder="jane@example.com" />
              </div>
              
              <div className="form-group">
                <label>Message</label>
                <textarea required rows="5" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary w-full" style={{marginTop: '16px'}}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
