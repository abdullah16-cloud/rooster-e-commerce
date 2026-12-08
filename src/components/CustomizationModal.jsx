import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Sparkles, ShoppingBag } from 'lucide-react';
import { BRAND_INFO, SAUCE_OPTIONS } from '../data/menuData';
import { formatPKR } from '../utils/formatters';

export default function CustomizationModal({ item, onClose, onConfirmAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [sauce, setSauce] = useState(item?.allowSauceSelection === false ? '' : SAUCE_OPTIONS[0]);
  const [isMealUpgrade, setIsMealUpgrade] = useState(false);
  const [instructions, setInstructions] = useState('');

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSauce(item.allowSauceSelection === false ? '' : SAUCE_OPTIONS[0]);
      setIsMealUpgrade(false);
      setInstructions('');
    }
  }, [item]);

  if (!item) return null;

  const mealAddon = item.allowMealUpgrade && isMealUpgrade ? BRAND_INFO.mealUpgradePrice : 0;
  const unitPrice = item.price + mealAddon;
  const lineTotal = unitPrice * quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirmAdd({
      productId: item.id,
      name: item.name,
      category: item.category || 'Special Deal',
      image: item.image,
      basePrice: item.price,
      unitPrice,
      quantity,
      sauce: item.allowSauceSelection === false ? '' : sauce,
      isMealUpgrade: Boolean(item.allowMealUpgrade && isMealUpgrade),
      instructions: instructions.trim(),
    });
    onClose();
  };

  return (
    <div className="backdrop" role="dialog" aria-modal="true" aria-labelledby="custom-modal-title">
      <div className="modal-card">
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
              Customize Your Order
            </span>
            <h3
              id="custom-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              {item.name}
            </h3>
          </div>
          <button
            type="button"
            className="icon-close-btn dark"
            onClick={onClose}
            aria-label="Close customization modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              paddingBottom: '16px',
              marginBottom: '18px',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: '78px', height: '78px', borderRadius: '14px', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--roosters-red)' }}>
                Base Price: {formatPKR(item.price)}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                {item.description || (item.items ? item.items.join(' • ') : '')}
              </p>
            </div>
          </div>

          {/* Meal Upgrade for Burgers */}
          {item.allowMealUpgrade && (
            <div style={{ marginBottom: '18px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  marginBottom: '8px',
                }}
              >
                Meal Upgrade
              </label>
              <div
                className={`meal-upgrade-box ${isMealUpgrade ? 'active' : ''}`}
                onClick={() => setIsMealUpgrade((prev) => !prev)}
                role="checkbox"
                aria-checked={isMealUpgrade}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsMealUpgrade((prev) => !prev);
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="checkbox"
                    checked={isMealUpgrade}
                    onChange={(e) => setIsMealUpgrade(e.target.checked)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--roosters-red)' }}
                  />
                  <div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: '0.94rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Sparkles size={15} color="#D98B0F" />
                      <span>Add Fries &amp; Drink as a Meal</span>
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Includes crispy regular fries + 345ml chilled drink
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 900,
                    color: 'var(--roosters-red)',
                  }}
                >
                  +{formatPKR(BRAND_INFO.mealUpgradePrice)}
                </span>
              </div>
            </div>
          )}

          {/* Sauce Selection */}
          {item.allowSauceSelection !== false && (
            <div style={{ marginBottom: '18px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  marginBottom: '8px',
                }}
              >
                Select Signature Sauce
              </label>
              <div className="sauce-grid">
                {SAUCE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`sauce-option ${sauce === option ? 'selected' : ''}`}
                    onClick={() => setSauce(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '18px',
            }}
          >
            <span style={{ fontSize: '0.88rem', fontWeight: 800 }}>Quantity</span>
            <div className="qty-control">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="qty-val">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Special Instructions */}
          <div className="form-field">
            <label htmlFor="item-instructions">Additional Instructions (Optional)</label>
            <textarea
              id="item-instructions"
              rows="2"
              className="form-input"
              placeholder="e.g. Extra spicy, no pickles, sauce on the side..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px 20px', fontSize: '1rem', marginTop: '6px' }}
          >
            <ShoppingBag size={18} />
            <span>Add to Cart • {formatPKR(lineTotal)}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
