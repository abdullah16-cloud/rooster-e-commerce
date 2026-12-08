import React, { useState, useMemo } from 'react';
import { Search, UtensilsCrossed } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import ProductCard from './ProductCard';

export default function MenuSection({
  categories,
  items,
  activeCategory,
  onSelectCategory,
  onQuickAdd,
  onCustomize,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">
              <UtensilsCrossed size={14} />
              <span>Fresh Off The Kitchen</span>
            </span>
            <h2 className="section-title">Explore Our Full Menu</h2>
            <p className="section-subtitle">
              From signature injected burgers and crisp Arabian broast to aromatic saffron mandi —
              pick your craving and customize it your way.
            </p>
          </div>
        </div>

        <div className="menu-controls">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={onSelectCategory}
          />

          <div className="menu-search-wrap">
            <Search size={16} className="menu-search-icon" />
            <input
              type="search"
              className="menu-search-input"
              placeholder="Search burgers, mandi, wings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search menu items"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '56px 20px',
              background: '#FFFFFF',
              borderRadius: '18px',
              border: '1px solid var(--border-light)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
              No matching menu items found
            </h3>
            <p style={{ color: 'var(--text-muted)', margin: '8px 0 18px' }}>
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onQuickAdd={onQuickAdd}
                onCustomize={onCustomize}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
