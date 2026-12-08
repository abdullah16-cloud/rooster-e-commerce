import React from 'react';
import { Plus, SlidersHorizontal, Sparkles } from 'lucide-react';
import { formatPKR } from '../utils/formatters';
import { BRAND_INFO } from '../data/menuData';

export default function ProductCard({ item, onQuickAdd, onCustomize }) {
  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <img src={item.image} alt={`${item.name} - ${item.category}`} loading="lazy" />
        {item.badge && <span className="product-badge">{item.badge}</span>}
        <span className="product-category-tag">{item.category}</span>
      </div>

      <div className="product-body">
        <div className="product-top-row">
          <h3 className="product-name">{item.name}</h3>
          <span className="product-price">{formatPKR(item.price)}</span>
        </div>

        <p className="product-desc">{item.description}</p>

        {item.allowMealUpgrade && (
          <div className="product-meal-hint">
            <Sparkles size={13} />
            <span>Make it a Meal (+Fries & Drink) for +{formatPKR(BRAND_INFO.mealUpgradePrice)}</span>
          </div>
        )}

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary btn-card-add"
            onClick={() => onQuickAdd(item)}
          >
            <Plus size={16} />
            <span>Add to Cart</span>
          </button>

          {(item.allowMealUpgrade || item.allowSauceSelection) && (
            <button
              type="button"
              className="btn-card-custom"
              onClick={() => onCustomize(item)}
              aria-label={`Customize ${item.name}`}
            >
              <SlidersHorizontal size={14} />
              <span>Customize</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
