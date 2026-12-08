import React from 'react';
import { Flame } from 'lucide-react';
import DealCard from './DealCard';

export default function DealsSection({ deals, onQuickAddDeal, onCustomizeDeal }) {
  return (
    <section id="deals" className="deals-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow dark-bg">
              <Flame size={14} />
              <span>Combo Combos & Value Boxes</span>
            </span>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>
              Featured & Special Deals
            </h2>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.72)' }}>
              Built for solo feasts, duos, and full squad nights — maximum crunch and flavor at
              unbeatable Pakistani Rupee combo prices.
            </p>
          </div>
        </div>

        <div className="deals-grid">
          {deals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              onQuickAdd={onQuickAddDeal}
              onCustomize={onCustomizeDeal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
