import React, { useState, useMemo } from 'react';
import { Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO, MENU_CATEGORIES, MENU_ITEMS, SPECIAL_DEALS } from './data/menuData';
import { formatPKR } from './utils/formatters';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import DealsSection from './components/DealsSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomizationModal from './components/CustomizationModal';
import CheckoutForm from './components/CheckoutForm';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [customizingItem, setCustomizingItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const popularItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.isPopular).slice(0, 4),
    []
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__roostersToastTimer);
    window.__roostersToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  const addToCart = (newItem) => {
    const cartKey = [
      newItem.productId,
      newItem.isMealUpgrade ? 'meal' : 'solo',
      newItem.sauce || 'nosauce',
      newItem.instructions || 'none',
    ].join('::');

    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + (newItem.quantity || 1) }
            : entry
        );
      }
      return [...prev, { ...newItem, cartKey, quantity: newItem.quantity || 1 }];
    });

    showToast(`Added ${newItem.quantity || 1}x ${newItem.name} to cart`);
  };

  const handleQuickAddProduct = (item) => {
    addToCart({
      productId: item.id,
      name: item.name,
      category: item.category,
      image: item.image,
      basePrice: item.price,
      unitPrice: item.price,
      quantity: 1,
      sauce: item.allowSauceSelection ? 'Garlic' : '',
      isMealUpgrade: false,
      instructions: '',
    });
  };

  const handleQuickAddDeal = (deal) => {
    addToCart({
      productId: deal.id,
      name: deal.name,
      category: 'Special Deal',
      image: deal.image,
      basePrice: deal.price,
      unitPrice: deal.price,
      quantity: 1,
      sauce: 'Garlic',
      isMealUpgrade: false,
      instructions: '',
    });
  };

  const handleCustomizeDeal = (deal) => {
    setCustomizingItem({
      ...deal,
      category: 'Special Deal',
      allowMealUpgrade: false,
      allowSauceSelection: true,
    });
  };

  const handleIncreaseQty = (cartKey) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQty = (cartKey) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderNowFromHero = () => {
    if (cartItems.length > 0) {
      setIsCartOpen(true);
    } else {
      const dealsEl = document.getElementById('deals');
      if (dealsEl) dealsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      <Navbar
        cartCount={cartCount}
        cartTotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
        formatPrice={formatPKR}
      />

      <main>
        <Hero onOrderNowClick={handleOrderNowFromHero} />

        {/* Red Promotional Banner */}
        <section className="red-banner" aria-label="Promotional Offer">
          <div className="container red-banner-inner">
            <div>
              <div className="red-banner-title">
                Upgrade Any Burger To A Full Meal For Just Rs. {BRAND_INFO.mealUpgradePrice}!
              </div>
              <p style={{ fontSize: '0.95rem', opacity: 0.92 }}>
                Click &ldquo;Customize&rdquo; on any burger to add crispy fries, a chilled drink, and
                Garlic, Honey Mustard, or Chipotle sauce.
              </p>
            </div>
            <a
              href="#menu"
              className="btn btn-orange"
              onClick={() => setActiveCategory('Burgers')}
            >
              <span>Customize a Burger</span>
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* Popular Food Section on Homepage */}
        <section className="popular-section" aria-label="Popular Food">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">
                  <Flame size={14} />
                  <span>Most Ordered Favorites</span>
                </span>
                <h2 className="section-title">Popular Right Now</h2>
              </div>
              <a href="#menu" className="btn btn-dark">
                <span>View All Menu</span>
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="popular-grid">
              {popularItems.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onQuickAdd={handleQuickAddProduct}
                  onCustomize={(selected) => setCustomizingItem(selected)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured & Special Deals */}
        <DealsSection
          deals={SPECIAL_DEALS}
          onQuickAddDeal={handleQuickAddDeal}
          onCustomizeDeal={handleCustomizeDeal}
        />

        {/* Complete Interactive Menu */}
        <MenuSection
          categories={MENU_CATEGORIES}
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onQuickAdd={handleQuickAddProduct}
          onCustomize={(selected) => setCustomizingItem(selected)}
        />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      {/* Customization Modal */}
      <CustomizationModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirmAdd={addToCart}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleIncreaseQty}
        onDecrease={handleDecreaseQty}
        onRemove={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* WhatsApp Checkout Form */}
      <CheckoutForm
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={() => setCartItems([])}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#F5A623" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
