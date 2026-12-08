import React from 'react';
import { Phone, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/menuData';

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div style={{ maxWidth: '640px' }}>
          <span className="section-eyebrow">
            <MessageCircle size={14} />
            <span>Connect With Roosters</span>
          </span>
          <h2 className="section-title">Order &amp; Follow Us</h2>
          <p className="section-subtitle">
            Reach out directly on Phone / WhatsApp for order inquiries, or follow our official
            social channels for the latest deals and savory drops.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon-box">
              <Phone size={24} />
            </div>
            <h3>Phone &amp; WhatsApp</h3>
            <div className="contact-value">{BRAND_INFO.phone}</div>
            <p className="contact-note">
              Direct WhatsApp order desk for fast demo checkout &amp; meal inquiries.
            </p>
            <a
              href={BRAND_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ marginTop: 'auto', width: 'fit-content' }}
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon-box" style={{ background: 'rgba(245,166,35,0.16)', color: '#B56B00' }}>
              <Instagram size={24} />
            </div>
            <h3>Instagram</h3>
            <div className="contact-value">{BRAND_INFO.instagram}</div>
            <p className="contact-note">
              Catch crispy reels, new burger launches, and exclusive seasonal combos.
            </p>
            <a
              href="https://instagram.com/roosterspk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
              style={{ marginTop: 'auto', width: 'fit-content' }}
            >
              <Instagram size={16} />
              <span>Follow {BRAND_INFO.instagram}</span>
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon-box" style={{ background: 'rgba(23,23,23,0.08)', color: '#171717' }}>
              <Facebook size={24} />
            </div>
            <h3>Facebook</h3>
            <div className="contact-value">{BRAND_INFO.facebook}</div>
            <p className="contact-note">
              Stay updated with family feast announcements, squad deals, and community highlights.
            </p>
            <a
              href="https://facebook.com/roosterspk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
              style={{ marginTop: 'auto', width: 'fit-content' }}
            >
              <Facebook size={16} />
              <span>Visit / {BRAND_INFO.facebook}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
