import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, MapPin, Phone, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="nav-brand" style={{marginBottom: '16px', display: 'inline-block'}}>
              <span style={{color: 'var(--color-green-dark)'}}>Kiwi</span> & Co.
            </Link>
            <p style={{color: 'var(--color-text-light)', marginBottom: '24px', maxWidth: '300px'}}>
              Soft as Mother's Touch. Pure as Nature. 100% natural, homemade style baby nutrition from Andhra Pradesh.
            </p>
            <div style={{display: 'flex', gap: '16px'}}>
              <a href="#" aria-label="Instagram" style={{color: 'var(--color-text-main)'}}>
                <Camera size={24} />
              </a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/shop">Shop All</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/guide">Nutrition Guide</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Categories</h4>
            <ul className="footer-links">
              <li><Link to="/shop?category=6M%2B">6 Months+</Link></li>
              <li><Link to="/shop?category=1Y%2B">1 Year+</Link></li>
              <li><Link to="/shop?category=2Y%2B">Toddlers</Link></li>
              <li><Link to="/shop?category=All">Bath & Care</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-links">
              <li style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
                <MapPin size={20} style={{color: 'var(--color-green-dark)', flexShrink: 0}} />
                <span>Andhra Pradesh, India</span>
              </li>
              <li style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
                <Phone size={20} style={{color: 'var(--color-green-dark)', flexShrink: 0}} />
                <span>+91 9440037603</span>
              </li>
              <li style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
                <Mail size={20} style={{color: 'var(--color-green-dark)', flexShrink: 0}} />
                <span>hello@kiwiandco.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Kiwi & Co. Made with <Heart size={14} style={{display:'inline', color:'var(--color-pink-dark)'}}/> for babies.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
