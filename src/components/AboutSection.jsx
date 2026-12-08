import React from 'react';
import { Award, Flame } from 'lucide-react';
import { BRAND_INFO } from '../data/menuData';

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-collage">
          <div className="about-img-card tall">
            <img src="/images/injected-broast.jpg" alt="Roosters Arabian Injected Broast" loading="lazy" />
          </div>
          <div className="about-img-card">
            <img src="/images/arabian-mandi.jpg" alt="Roosters Arabian Mandi Platter" loading="lazy" />
          </div>
          <div className="about-img-card">
            <img src="/images/saucy-wings.jpg" alt="Roosters Saucy Wings" loading="lazy" />
          </div>
        </div>

        <div>
          <span className="section-eyebrow">
            <Award size={14} />
            <span>About {BRAND_INFO.name}</span>
          </span>

          <h2 className="section-title">
            Crafted For Bold Crunch &amp; Unforgettable Arabian Flavor
          </h2>

          <div className="about-tagline-box">{BRAND_INFO.aboutTagline}</div>

          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '14px' }}>
            At <strong>{BRAND_INFO.name}</strong>, every bite is built around our promise of{' '}
            <strong>{BRAND_INFO.tagline}</strong> We bring together crispy, freshly prepared fast-food
            favorites and rich Arabian culinary traditions under one roof.
          </p>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
            Whether you are craving our signature <strong>Crispy Boy Monster</strong> and{' '}
            <strong>Special Injected Burger</strong>, freshly roasted{' '}
            <strong>Arabian Shawarma</strong>, tender golden{' '}
            <strong>Arabian Injected Broast</strong>, or aromatic saffron{' '}
            <strong>Arabian Mandi</strong>, every order is seasoned, fried, and packed hot to
            satisfy big cravings.
          </p>

          <div className="about-pillars">
            <div className="about-pillar">
              <h4>Signature Burgers &amp; Broast</h4>
              <p>Crisp golden coatings with deep-injected marinades and custom sauces.</p>
            </div>
            <div className="about-pillar">
              <h4>Authentic Arabian Classics</h4>
              <p>Flame-roasted shawarma wraps, bite boxes, and slow-steamed mandi platters.</p>
            </div>
            <div className="about-pillar">
              <h4>Custom Sauces &amp; Meals</h4>
              <p>Choose Garlic, Honey Mustard, or Chipotle, plus Rs. 200 burger meal upgrades.</p>
            </div>
            <div className="about-pillar">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={15} color="#C71920" />
                <span>Loaded Squad Deals</span>
              </h4>
              <p>Generous combo boxes built for solo cravings, duos, and family feasts.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
