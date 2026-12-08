import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPKR } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  cartItems,
  subtotal,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClearCart,
  onProceedToCheckout,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={onClose}
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="#F5A623" />
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                Your Cart
              </h2>
              <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.68)' }}>
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)} item(s) selected
              </span>
            </div>
          </div>

          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close Cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '56px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: 'var(--cream)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--roosters-red)',
                }}
              >
                <ShoppingBag size={32} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                Your Cart is Empty
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '280px' }}>
                Hungry yet? Explore our Crispy Burgers, Arabian Shawarma, Injected Broast, and Combo
                Deals!
              </p>
              <a href="#menu" className="btn btn-primary" onClick={onClose}>
                Browse Menu
              </a>
            </div>
          ) : (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  ORDER ITEMS
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--roosters-red)',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  Clear All
                </button>
              </div>

              {cartItems.map((item) => (
                <div key={item.cartKey} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <h4 style={{ fontWeight: 800, fontSize: '0.96rem', lineHeight: 1.25 }}>
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemove(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#999',
                          cursor: 'pointer',
                          padding: '2px',
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cart-item-meta">
                      {item.isMealUpgrade && (
                        <div style={{ color: '#9e5d00', fontWeight: 700 }}>
                          + Meal Upgrade (Fries &amp; Drink)
                        </div>
                      )}
                      {item.sauce && <div>Sauce: {item.sauce}</div>}
                      {item.instructions && <div>Note: &ldquo;{item.instructions}&rdquo;</div>}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '10px',
                      }}
                    >
                      <div className="qty-control">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onDecrease(item.cartKey)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onIncrease(item.cartKey)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.2rem',
                          fontWeight: 900,
                          color: 'var(--roosters-red)',
                        }}
                      >
                        {formatPKR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.92rem',
                color: 'var(--text-muted)',
                marginBottom: '6px',
              }}
            >
              <span>Subtotal</span>
              <span style={{ fontWeight: 700, color: 'var(--dark-black)' }}>
                {formatPKR(subtotal)}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '14px',
              }}
            >
              <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>Total Amount</span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  fontWeight: 900,
                  color: 'var(--roosters-red)',
                }}
              >
                {formatPKR(subtotal)}
              </span>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px 20px', fontSize: '1rem' }}
              onClick={onProceedToCheckout}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
