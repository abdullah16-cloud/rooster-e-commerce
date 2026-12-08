import React, { useState } from 'react';
import { X, MessageCircle, AlertTriangle, CheckCircle2, ExternalLink, Copy } from 'lucide-react';
import { BRAND_INFO } from '../data/menuData';
import { formatPKR, buildWhatsAppOrderUrl } from '../utils/formatters';

export default function CheckoutForm({ isOpen, cartItems, subtotal, onClose, onOrderComplete }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: '',
  });
  const [errors, setErrors] = useState({});
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Customer name is required.';
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.address.trim()) nextErrors.address = 'Delivery address is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || cartItems.length === 0) return;

    const url = buildWhatsAppOrderUrl(BRAND_INFO.whatsappBaseUrl, formData, cartItems, subtotal);
    setGeneratedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (!generatedUrl) return;
    const textPart = decodeURIComponent(generatedUrl.split('text=')[1] || '');
    try {
      await navigator.clipboard.writeText(textPart);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndFinish = () => {
    setGeneratedUrl('');
    setFormData({ name: '', phone: '', address: '', instructions: '' });
    onOrderComplete();
    onClose();
  };

  return (
    <div className="backdrop" role="dialog" aria-modal="true" aria-labelledby="checkout-modal-title">
      <div className="modal-card" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <div>
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                color: 'var(--roosters-red)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              WhatsApp Express Checkout
            </span>
            <h3
              id="checkout-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.7rem',
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              Complete Your Order
            </h3>
          </div>
          <button
            type="button"
            className="icon-close-btn dark"
            onClick={onClose}
            aria-label="Close checkout"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="demo-alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Demo Ordering System:</strong> This website is a frontend demonstration.
              Submitting creates a pre-filled WhatsApp message to{' '}
              <strong>{BRAND_INFO.phone}</strong> — the restaurant must confirm item availability,
              delivery charges, and final order confirmation.
            </div>
          </div>

          {/* Order Summary */}
          <div
            style={{
              background: 'var(--cream)',
              borderRadius: '14px',
              padding: '14px 16px',
              marginBottom: '18px',
              border: '1px solid var(--border-light)',
            }}
          >
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--text-muted)',
                marginBottom: '10px',
              }}
            >
              Order Summary ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '170px', overflowY: 'auto' }}>
              {cartItems.map((item) => (
                <div
                  key={item.cartKey}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    fontSize: '0.88rem',
                  }}
                >
                  <div>
                    <strong>
                      {item.quantity}x {item.name}
                    </strong>
                    {(item.isMealUpgrade || item.sauce || item.instructions) && (
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {[
                          item.isMealUpgrade ? 'Meal (+Fries & Drink)' : null,
                          item.sauce ? `Sauce: ${item.sauce}` : null,
                          item.instructions ? `Note: ${item.instructions}` : null,
                        ]
                          .filter(Boolean)
                          .join(' • ')}
                      </div>
                    )}
                  </div>
                  <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: '1px dashed rgba(23,23,23,0.2)',
                marginTop: '10px',
                paddingTop: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontWeight: 800 }}>Total Amount</span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.55rem',
                  fontWeight: 900,
                  color: 'var(--roosters-red)',
                }}
              >
                {formatPKR(subtotal)}
              </span>
            </div>
          </div>

          {!generatedUrl ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="customer-name">Customer Name *</label>
                <input
                  id="customer-name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && (
                  <span style={{ color: 'var(--roosters-red)', fontSize: '0.78rem', fontWeight: 600 }}>
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="customer-phone">Phone Number *</label>
                <input
                  id="customer-phone"
                  type="tel"
                  className="form-input"
                  placeholder="e.g. 0300-1234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                {errors.phone && (
                  <span style={{ color: 'var(--roosters-red)', fontSize: '0.78rem', fontWeight: 600 }}>
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="customer-address">Delivery Address *</label>
                <textarea
                  id="customer-address"
                  rows="2"
                  className="form-input"
                  placeholder="House / Flat #, Street, Sector / Area, Landmark"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
                {errors.address && (
                  <span style={{ color: 'var(--roosters-red)', fontSize: '0.78rem', fontWeight: 600 }}>
                    {errors.address}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="order-instructions">Special Instructions (Optional)</label>
                <input
                  id="order-instructions"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Call upon arrival, extra ketchup sachets"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px 20px', fontSize: '1rem', marginTop: '4px' }}
              >
                <MessageCircle size={19} />
                <span>Send Order via WhatsApp ({BRAND_INFO.phone})</span>
              </button>
            </form>
          ) : (
            <div
              style={{
                background: '#f0fdf4',
                border: '1px solid #86efac',
                borderRadius: '14px',
                padding: '18px',
                textAlign: 'center',
              }}
            >
              <CheckCircle2 size={34} color="#16a34a" style={{ margin: '0 auto 8px' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#14532d' }}>
                WhatsApp Order Ready!
              </h4>
              <p style={{ fontSize: '0.86rem', color: '#166534', margin: '6px 0 14px' }}>
                Your pre-filled order message has been prepared for WhatsApp ({BRAND_INFO.phone}).
                Please confirm with Roosters Restaurant upon opening WhatsApp.
              </p>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  <span>Open WhatsApp Chat</span>
                </a>
                <button type="button" className="btn btn-dark" onClick={handleCopySummary}>
                  <Copy size={16} />
                  <span>{copied ? 'Copied Order!' : 'Copy Order Text'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetAndFinish}
                style={{
                  marginTop: '14px',
                  background: 'none',
                  border: 'none',
                  color: '#166534',
                  fontWeight: 700,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                }}
              >
                Clear Cart &amp; Start New Demo Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
