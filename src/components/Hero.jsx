import React from 'react';
import { Flame, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/menuData';

export default function Hero({ onOrderNowClick }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Flame size={15} />
            <span>{BRAND_INFO.name} • {BRAND_INFO.tagline}</span>
          </div>

          <h1 className="hero-title">
            Bigger <span className="accent">Cravings,</span>
            <br />
            Better <span className="red-accent">Deals!</span>
          </h1>

          <p className="hero-desc">
            Sink your teeth into golden crunchy burgers, authentic Arabian Shawarma, signature
            Arabian Injected Broast, and slow-steamed Arabian Mandi — crafted fresh to deliver{' '}
            <strong style={{ color: '#FFFFFF' }}>{BRAND_INFO.aboutTagline}</strong>
          </p>

          <div className="hero-ctas">
            <a href="#menu" className="btn btn-primary">
              <span>Explore Menu</span>
              <ArrowRight size={18} />
            </a>
            <button type="button" className="btn btn-orange" onClick={onOrderNowClick}>
              <ShoppingBag size={18} />
              <span>Order Now</span>
            </button>
          </div>

          <div className="hero-highlights">
            <div>
              <div className="hero-stat-title">Rs. 349+</div>
              <div className="hero-stat-sub">Signature Burgers</div>
            </div>
            <div>
              <div className="hero-stat-title">8 Combos</div>
              <div className="hero-stat-sub">Loaded Value Deals</div>
            </div>
            <div>
              <div className="hero-stat-title">WhatsApp</div>
              <div className="hero-stat-sub">Instant Demo Order</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img
              src="/images/hero-feast.jpg"
              alt="Roosters crispy fried chicken burger, golden broast, and fries feast"
            />
            <div className="hero-floating-tag">
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: 'var(--orange)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  <Sparkles size={13} />
                  <span>Chef Spotlight • Twin Box</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', color: '#FFFFFF' }}>
                  2 Crispy Boy + Quarter Injected Broast + Fries & Drink
                </div>
              </div>
              <div className="hero-floating-price">Rs. 1,599</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
