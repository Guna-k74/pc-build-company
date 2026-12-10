import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_BUILD, PRODUCTS } from './data/catalog';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import ProductShowcase from './components/ProductShowcase';
import PCBuilderSection from './components/PCBuilderSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import SideDrawer from './components/SideDrawer';
import ProductModal from './components/ProductModal';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import Toast from './components/Toast';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const [cart, setCart] = useState([
    { id: 'gpu-4090', qty: 1 },
    { id: 'ram-ddr5', qty: 1 },
  ]);
  const [wishlist, setWishlist] = useState(['cpu-i9']);
  const [couponApplied, setCouponApplied] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('cart');

  const [selectedBuild, setSelectedBuild] = useState(DEFAULT_BUILD);
  const [inspectedProductId, setInspectedProductId] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleSelectCategory = (cat, shouldScroll = true) => {
    setActiveCategory(cat);
    if (shouldScroll) {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSearch = () => {
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInputRef.current?.focus(), 400);
  };

  const handleAddToCart = (id) => {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (!prod) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (existing) {
        return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { id, qty: 1 }];
    });
    showToast(`Added ${prod.name} to cart`);
  };

  const handleToggleWishlist = (id) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        showToast('Removed from wishlist');
        return prev.filter((x) => x !== id);
      }
      showToast('Saved to wishlist');
      return [...prev, id];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const handleApplyCoupon = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (code === 'NEXUS10') {
      setCouponApplied(true);
      showToast('Coupon NEXUS10 applied (10% OFF)');
    } else {
      showToast('Try coupon code NEXUS10 for 10% off');
    }
  };

  const handleOpenDrawer = (mode) => {
    setDrawerMode(mode);
    setDrawerOpen(true);
  };

  const handleUpdateBuildSlot = (key, val) => {
    setSelectedBuild((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetBuilder = () => {
    setSelectedBuild(DEFAULT_BUILD);
    showToast('PC Builder reset to flagship defaults');
  };

  const handleAddBuildToCart = () => {
    const buildIds = Object.values(selectedBuild);
    setCart((prev) => {
      const next = [...prev];
      buildIds.forEach((id) => {
        const idx = next.findIndex((c) => c.id === id);
        if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        else next.push({ id, qty: 1 });
      });
      return next;
    });
    handleOpenDrawer('cart');
    showToast('Complete custom PC build added to cart');
  };

  const handleCompleteOrder = () => {
    setCart([]);
    setCouponApplied(false);
    setCheckoutOpen(false);
    showToast('Order confirmed! Dispatching within 48h.');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    return prod ? sum + prod.price * item.qty : sum;
  }, 0);
  const cartTotal = cartSubtotal - (couponApplied ? Math.round(cartSubtotal * 0.1) : 0);
  const inspectedProduct = PRODUCTS.find((p) => p.id === inspectedProductId) || null;

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onScrollToSearch={handleScrollToSearch}
        onOpenDrawer={handleOpenDrawer}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <CategoriesSection onSelectCategory={(cat) => handleSelectCategory(cat, true)} />
        <ProductShowcase
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          priceFilter={priceFilter}
          onPriceFilterChange={setPriceFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onOpenProduct3D={(id) => setInspectedProductId(id)}
          searchInputRef={searchInputRef}
        />
        <PCBuilderSection
          selectedBuild={selectedBuild}
          onUpdateSlot={handleUpdateBuildSlot}
          onResetBuilder={handleResetBuilder}
          onAddBuildToCart={handleAddBuildToCart}
        />
        <AboutSection />
      </main>

      <Footer onOpenDrawer={handleOpenDrawer} onOpenAuth={() => setAuthOpen(true)} />

      <SideDrawer
        isOpen={drawerOpen}
        mode={drawerMode}
        cart={cart}
        wishlist={wishlist}
        couponApplied={couponApplied}
        onClose={() => setDrawerOpen(false)}
        onOpenCart={() => setDrawerMode('cart')}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        onUpdateQty={handleUpdateQty}
        onApplyCoupon={handleApplyCoupon}
        onProceedToCheckout={() => {
          setDrawerOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProductId(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        totalAmount={cartTotal}
        onClose={() => setCheckoutOpen(false)}
        onCompleteOrder={handleCompleteOrder}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSignedIn={() => {
          setAuthOpen(false);
          showToast('Signed in to NEXUS Account');
        }}
      />

      <Toast message={toastMsg} />
    </div>
  );
}
