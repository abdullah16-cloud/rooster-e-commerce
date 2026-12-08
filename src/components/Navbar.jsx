import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import RoosterLogo from './RoosterLogo';
import { BRAND_INFO } from '../data/menuData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Deals', href: '#deals' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount, cartTotal, onOpenCart, formatPrice }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div className="promo-strip">
        <div className="container promo-strip-inner">
          <span className="promo-pill">Hot Deal</span>
          <span>
            {BRAND_INFO.heroHeading} Upgrade any Burger to a full Meal (Fries + Drink) for just Rs.{' '}
            {BRAND_INFO.mealUpgradePrice}!
          </span>
        </div>
      </div>

      <header className="navbar-wrap">
        <div className="container navbar-inner">
          <a href="#home" aria-label="Roosters Home">
            <RoosterLogo />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a className="nav-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cart-trigger-btn"
              onClick={onOpenCart}
              aria-label="Open Cart"
            >
              <ShoppingBag size={18} />
              <span className="cart-trigger-text">
                Cart {cartCount > 0 ? `• ${formatPrice(cartTotal)}` : ''}
              </span>
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a className="mobile-nav-link" href={item.href} onClick={handleNavClick}>
                  <span>{item.label}</span>
                  <span style={{ color: 'var(--orange)', fontSize: '0.85rem' }}>→</span>
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ width: '100%', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
              >
                <span>Cart ({cartCount} items)</span>
                <span style={{ color: 'var(--orange)' }}>{formatPrice(cartTotal)}</span>
              </button>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
