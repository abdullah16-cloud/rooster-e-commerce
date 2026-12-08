import React from 'react';
import { CheckCircle2, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { formatPKR } from '../utils/formatters';

export default function DealCard({ deal, onQuickAdd, onCustomize }) {
  return (
    <article className={`deal-card ${deal.featured ? 'featured' : ''}`}>
      <div className="deal-img-wrap">
        <img src={deal.image} alt={deal.name} loading="lazy" />
        <span className="deal-tag">{deal.tag}</span>
        <span className="deal-price-pill">{formatPKR(deal.price)}</span>
      </div>

      <div className="deal-body">
        <h3 className="deal-name">{deal.name}</h3>

        <ul className="deal-items-list">
          {deal.items.map((line, idx) => (
            <li key={idx}>
              <CheckCircle2 size={15} className="deal-bullet" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1, padding: '10px 14px', fontSize: '0.88rem' }}
            onClick={() => onQuickAdd(deal)}
          >
            <ShoppingBag size={16} />
            <span>Add Deal</span>
          </button>
          <button
            type="button"
            className="btn btn-outline-light"
            style={{ padding: '10px 12px', fontSize: '0.82rem' }}
            onClick={() => onCustomize(deal)}
            title="Customize sauce or instructions"
            aria-label={`Customize ${deal.name}`}
          >
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
