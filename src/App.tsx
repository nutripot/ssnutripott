/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { PRODUCTS } from './data/products';
import { Product, CartItem } from './types';
import { Header } from './components/Header';
import { OrbitCarousel } from './components/OrbitCarousel';
import { ProductDetails, ProductProgress } from './components/ProductDetails';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { ExploreModal } from './components/ExploreModal';
import { ProductsSection } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OrderNowDrawer } from './components/OrderNowDrawer';
import { RevealSpan } from './components/AnimatedSpan';

const PRODUCT_TRANSITION = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1] as const,
  delay: 0,
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('ss-nutripot-cart-v1');
      if (raw !== null) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved)) return saved.flatMap(entry => {
          const product = PRODUCTS.find(p => p.id === entry.id);
          const quantity = Number(entry.quantity);
          return product && Number.isSafeInteger(quantity) && quantity > 0 ? [{ product, quantity }] : [];
        });
      }
    } catch {
      // Storage unavailable or corrupt: preserve the existing starting behavior.
    }
    return [{ product: PRODUCTS[0], quantity: 1 }];
  });
  const [orderItems, setOrderItems] = useState<CartItem[]>([]);
  const [orderSource, setOrderSource] = useState<'direct' | 'cart'>('direct');

  useEffect(() => {
    try {
      localStorage.setItem('ss-nutripot-cart-v1', JSON.stringify(cartItems.map(({ product, quantity }) => ({ id: product.id, quantity }))));
    } catch {
      // Cart remains usable if storage is unavailable.
    }
  }, [cartItems]);

  // Modal / Drawer States
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isOrderNowOpen, setIsOrderNowOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [exploreProduct, setExploreProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');

  const SLIDE_DURATION = 5000; // Exactly 5 seconds per product animation
  const startTimeRef = useRef<number>(Date.now());
  const elapsedRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  // Smooth next / prev navigation
  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % PRODUCTS.length);
    elapsedRef.current = 0;
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);
    elapsedRef.current = 0;
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  }, []);

  const handleSelectProduct = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    elapsedRef.current = 0;
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  }, [currentIndex]);

  // Auto-sliding effect in hero section
  useEffect(() => {
    if (isPaused) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      elapsedRef.current = Math.min(Date.now() - startTimeRef.current, SLIDE_DURATION);
      return;
    }

    startTimeRef.current = Date.now() - elapsedRef.current;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      elapsedRef.current = elapsed;
      const progress = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgressPercent(progress);

      if (elapsed >= SLIDE_DURATION) {
        elapsedRef.current = 0;
        handleNext();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused, currentIndex, handleNext]);

  // Preload and decode all product images once on mount to avoid switch delays
  useEffect(() => {
    PRODUCTS.forEach((product) => {
      const img = new Image();
      img.src = product.image;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Active section tracking on scroll
  const manualScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    const sectionIds = ['home', 'products', 'about', 'contact'];
    const handleScroll = () => {
      if (Date.now() < manualScrollUntilRef.current) return;
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (!existing) {
        if (delta > 0) {
          const productToAdd = PRODUCTS.find((p) => p.id === productId);
          if (productToAdd) {
            return [...prev, { product: productToAdd, quantity: delta }];
          }
        }
        return prev;
      }

      const newQty = existing.quantity + delta;
      if (newQty <= 0) {
        return prev.filter((item) => item.product.id !== productId);
      }

      return prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQty } : item
      );
    });
  };

  // Direct Order Now is a temporary draft, independent of the saved basket.
  const handleUpdateOrderQuantity = (productId: string, delta: number) => {
    setOrderItems(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (!existing) {
        const product = PRODUCTS.find(p => p.id === productId);
        return product && delta > 0 ? [...prev, { product, quantity: delta }] : prev;
      }
      const quantity = existing.quantity + delta;
      return quantity <= 0 ? prev.filter(item => item.product.id !== productId)
        : prev.map(item => item.product.id === productId ? { ...item, quantity } : item);
    });
  };

  const handleOpenDirectOrder = () => {
    setOrderSource('direct');
    setIsCartOpen(false);
    setIsOrderNowOpen(true);
  };
  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Nav item clicks - smooth scroll to section or open Order Now drawer
  const handleSelectNavTab = (tab: string) => {
    if (tab === 'ordernow') {
      handleOpenDirectOrder();
      return;
    }
    manualScrollUntilRef.current = Date.now() + 900;
    setActiveTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoToOrderNow = () => {
    setOrderSource('cart');
    setIsCartOpen(false);
    setIsOrderNowOpen(true);
  };

  const currentProduct = PRODUCTS[currentIndex];
  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen w-full bg-white text-[#63391F] flex flex-col font-sans selection:bg-[#D8B18A]/40 selection:text-[#63391F]">
      {/* FULL PAGE STORE - Always visible in background */}
      <div className="w-full flex flex-col">
        {/* Sticky Top Navigation Bar */}
        <div className="sticky top-0 z-40">
          <Header
            activeTab={activeTab}
            onSelectTab={handleSelectNavTab}
            cartCount={cartTotalCount}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenOrderNow={handleOpenDirectOrder}
          />
        </div>

          {/* 1. HOME / HERO SECTION: Iconic Orbital Carousel */}
          <section
            id="home"
            className="w-full min-h-0 scroll-mt-24 sm:scroll-mt-0 sm:min-h-[700px] lg:min-h-[780px] bg-gradient-to-b from-[#FCFAF6] via-white to-[#F9F6F0] flex flex-col justify-center relative overflow-hidden border-b border-[#D8B18A]/20"
          >
            <div
              className="max-w-7xl mx-auto flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-8 lg:gap-12 px-4 sm:px-10 lg:px-16 py-4 sm:py-8 lg:py-14 items-center relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* LEFT SIDE: Product Title, Price, Description, Benefits, Action Buttons & Controls */}
              <div className="lg:col-span-6 min-w-0 z-20 flex flex-col justify-center order-2 lg:order-1 lg:-translate-x-4 xl:-translate-x-6">
                <ProductDetails
                  product={currentProduct}
                  currentIndex={currentIndex}
                  totalProducts={PRODUCTS.length}
                  direction={direction}
                  progressPercent={progressPercent}
                  transitionKey={currentProduct.id}
                  transition={PRODUCT_TRANSITION}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onSelectProduct={handleSelectProduct}
                  onShopNow={handleAddToCart}
                  onExplore={(prod) => setExploreProduct(prod)}
                />
              </div>

              {/* RIGHT SIDE: Large Active Image + Semicircular Dotted Orbit with Moving Thumbnails */}
              <div className="lg:col-span-6 min-w-0 flex items-center justify-center order-1 lg:order-2 relative">
                <OrbitCarousel
                  products={PRODUCTS}
                  activeIndex={currentIndex}
                  onSelectProduct={handleSelectProduct}
                  direction={direction}
                  transitionKey={currentProduct.id}
                  transition={PRODUCT_TRANSITION}
                />
              </div>
            </div>

            {/* Centered hero pagination; artwork and text columns remain untouched. */}
            <div className="relative z-30 flex items-center justify-center w-full px-4 pb-6 -mt-2 lg:-mt-9">
              <ProductProgress product={currentProduct} currentIndex={currentIndex} totalProducts={PRODUCTS.length} progressPercent={progressPercent} transitionKey={currentProduct.id} transition={PRODUCT_TRANSITION} onSelectProduct={handleSelectProduct} />
            </div>
            {/* Minimalist Trust Strip */}
            <div className="w-full border-t border-[#D8B18A]/20 bg-[#F8F5EF]/70">
              <div className="max-w-7xl mx-auto px-4 sm:px-12 py-3.5 flex flex-wrap items-center justify-center sm:justify-between text-[11px] text-[#8B4D27] gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#8B4D27]" />
                  <RevealSpan delay={0.05} className="font-semibold text-[#63391F] span-hover hover:text-[#8B4D27]">
                    SS NUTRIPOT
                  </RevealSpan>
                  <span className="text-[#D8B18A]">·</span>
                  <RevealSpan delay={0.12} className="span-hover hover:text-[#63391F]">
                    100% Organically Raised Nutrition
                  </RevealSpan>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2 gap-y-1 sm:gap-6 text-[#63391F]/70">
                  <RevealSpan delay={0.18} className="span-hover hover:text-[#63391F]">
                    Pasture-Raised Free Range
                  </RevealSpan>
                  <span className="text-[#D8B18A]">·</span>
                  <RevealSpan delay={0.24} className="span-hover hover:text-[#63391F]">
                    Stone-Ground Millets
                  </RevealSpan>
                  <span className="text-[#D8B18A]">·</span>
                  <RevealSpan delay={0.3} className="span-hover hover:text-[#63391F]">
                    Daily Living Sprouts
                  </RevealSpan>
                </div>
              </div>
            </div>
          </section>

          {/* 2. PRODUCTS SECTION */}
          <ProductsSection
            products={PRODUCTS}
            onSelectProduct={(idx) => {
              setExploreProduct(PRODUCTS[idx]);
            }}
            onShopNow={handleAddToCart}
            onExplore={(prod) => setExploreProduct(prod)}
          />

          {/* 3. ABOUT SECTION */}
          <AboutSection />

          {/* 4. CONTACT SECTION */}
          <ContactSection />

          {/* 5. COMPREHENSIVE FOOTER */}
          <Footer onNavigate={handleSelectNavTab} />
        </div>

      {/* Interactive Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderNow={handleGoToOrderNow}
      />

      {/* Quick Order on WhatsApp Slide-over Drawer Overlay */}
      <OrderNowDrawer
        isOpen={isOrderNowOpen}
        onClose={() => setIsOrderNowOpen(false)}
        items={orderSource === 'cart' ? cartItems : orderItems}
        onUpdateQuantity={orderSource === 'cart' ? handleUpdateQuantity : handleUpdateOrderQuantity}
        onRemoveItem={orderSource === 'cart' ? handleRemoveItem : (id) => setOrderItems(prev => prev.filter(item => item.product.id !== id))}
        onClearCart={orderSource === 'cart' ? handleClearCart : () => setOrderItems([])}
      />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(idx) => {
          handleSelectProduct(idx);
          handleSelectNavTab('home');
        }}
        onShopNow={handleAddToCart}
      />

      {/* Explore Product Details Modal */}
      <ExploreModal
        product={exploreProduct}
        isOpen={Boolean(exploreProduct)}
        onClose={() => setExploreProduct(null)}
        onShopNow={handleAddToCart}
      />
    </div>
    </MotionConfig>
  );
}
