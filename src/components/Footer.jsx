import React from 'react';
import { Phone, Instagram, Facebook } from 'lucide-react';
import RoosterLogo from './RoosterLogo';
import { BRAND_INFO } from '../data/menuData';

export default function Footer({ onSelectCategory }) {
  const handleCategoryJump = (category) => {
    onSelectCategory(category);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <RoosterLogo />
            <p style={{ marginTop: '14px', fontSize: '0.92rem', color: 'rgba(255,255,255,0.72)', maxWidth: '300px' }}>
              {BRAND_INFO.heroHeading} {BRAND_INFO.aboutTagline}
            </p>
            <p style={{ marginTop: '10px', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
              Frontend Restaurant Demo — Orders submitted via WhatsApp require restaurant
              confirmation.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Explore Menu</a></li>
              <li><a href="#deals">Special Deals</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => handleCategoryJump('Burgers')}>Burgers</button></li>
              <li><button type="button" onClick={() => handleCategoryJump('Arabian Shawarma')}>Arabian Shawarma</button></li>
              <li><button type="button" onClick={() => handleCategoryJump('Arabian Injected Broast')}>Arabian Injected Broast</button></li>
              <li><button type="button" onClick={() => handleCategoryJump('Arabian Mandi')}>Arabian Mandi</button></li>
              <li><button type="button" onClick={() => handleCategoryJump('Starters')}>Starters &amp; Drinks</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact &amp; Socials</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={15} color="#F5A623" />
                <a href={BRAND_INFO.whatsappBaseUrl} target="_blank" rel="noopener noreferrer">
                  {BRAND_INFO.phone}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Instagram size={15} color="#F5A623" />
                <a href="https://instagram.com/roosterspk" target="_blank" rel="noopener noreferrer">
                  {BRAND_INFO.instagram}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Facebook size={15} color="#F5A623" />
                <a href="https://facebook.com/roosterspk" target="_blank" rel="noopener noreferrer">
                  {BRAND_INFO.facebook}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name} — {BRAND_INFO.tagline}
          </span>
          <span>All prices displayed in Pakistani Rupees (Rs.) • Frontend Demo Only</span>
        </div>
      </div>
    </footer>
  );
}
