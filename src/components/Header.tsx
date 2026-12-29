import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { Search, ShoppingBag, Leaf } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenOrderNow: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenOrderNow,
}) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const updateIndicator = React.useCallback(() => {
    const activeEl = buttonRefs.current[activeTab];
    if (!activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    let mounted = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (mounted) updateIndicator();
      });
    }
    return () => {
      mounted = false;
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  return (
    <header className="w-full border-b border-[#D8B18A]/20 bg-white/80 backdrop-blur-md relative z-30 transition-colors">
      <div className="w-full grid grid-cols-[minmax(0,1fr)_auto] sm:flex sm:flex-wrap lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-6 lg:px-8 py-2.5 sm:py-5">
      {/* Brand Logo - Top Left */}
      <button
        onClick={() => onSelectTab('home')}
        className="flex min-w-0 shrink-0 items-center gap-1 max-[359px]:gap-1 min-[360px]:gap-1.5 sm:gap-3 text-left group focus-visible:outline-none cursor-pointer lg:justify-self-start"
      >
        <img src="/assets/nutripot-brand-mark-hd.svg" alt="" className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 min-[420px]:w-10 min-[420px]:h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl object-contain" />
        <div className="flex flex-col">
          <img src="/assets/nutripot-wordmark.png" alt="SS NUTRIPOT" className="w-[88px] min-[360px]:w-[102px] min-[420px]:w-[124px] sm:w-[160px] h-auto object-contain [filter:url(/assets/nutripot-logo-filter.svg#remove-cream)]" />
          <span className="text-[6.5px] min-[360px]:text-[7px] min-[420px]:text-[8px] sm:text-[10px] uppercase font-sans tracking-[0.14em] sm:tracking-[0.25em] whitespace-nowrap text-[#B47A4D] font-semibold transition-colors duration-300 group-hover:text-[#8B4D27]">
            Pure & Wholesome
          </span>
        </div>
      </button>

      {/* Navigation Menu - Center */}
      <nav className="flex col-span-2 sm:col-auto order-last lg:order-none w-full lg:w-auto justify-between sm:justify-center items-center gap-1 sm:gap-7 text-sm font-medium relative">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              onClick={() => onSelectTab(item.id)}
              className={`relative flex-1 sm:flex-none py-2 sm:py-1 px-1 sm:px-2 lg:px-3 transition-colors whitespace-nowrap cursor-pointer text-[12px] sm:text-sm font-medium ${
                isActive
                  ? 'text-[#63391F] font-semibold'
                  : 'text-[#8B4D27]/75 hover:text-[#63391F]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
        {/* Single persistent underline that smoothly slides from one tab to another */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-0.5 bg-[#8B4D27] rounded-full ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            indicator.ready
              ? 'opacity-100 transition-[transform,width,opacity] duration-300'
              : 'opacity-0'
          }`}
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
          }}
        />
      </nav>

      {/* Action Icons & Order Now Button - Top Right */}
      <div className="flex shrink-0 ml-auto lg:ml-0 lg:justify-self-end items-center gap-1 min-[360px]:gap-1.5 min-[420px]:gap-2.5 sm:gap-4 lg:gap-5 xl:gap-6 lg:translate-x-3">
        {/* Search Icon */}
        <button
          onClick={onOpenSearch}
          aria-label="Search products and nutrients"
          className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 min-[420px]:w-9 min-[420px]:h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#63391F] hover:bg-[#F8F5EF] hover:text-[#8B4D27] transition-colors cursor-pointer border border-[#D8B18A]/30"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Shopping Bag Icon */}
        <button
          onClick={onOpenCart}
          aria-label="Shopping bag"
          className="relative w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 min-[420px]:w-9 min-[420px]:h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#F8F5EF] text-[#63391F] hover:bg-[#8B4D27] hover:text-white transition-all duration-200 cursor-pointer border border-[#D8B18A]/40 shadow-sm"
        >
          <ShoppingBag className="w-4 h-4" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 text-[11px] font-bold text-white bg-[#8B4D27] rounded-full flex items-center justify-center border-2 border-white tabular-nums animate-scale">
              {cartCount}
            </span>
          )}
        </button>

        {/* Prominent Order Now Button - Far Right Corner */}
        <button
          onClick={onOpenOrderNow}
          className="group px-2 min-[360px]:px-2.5 min-[420px]:px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#8B4D27] hover:bg-[#63391F] text-white text-[9px] min-[360px]:text-[10px] min-[420px]:text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5 shadow-md shadow-[#8B4D27]/25 hover:shadow-lg transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95"
        >
          <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">Order Now</span>
        </button>
      </div>
      </div>
    </header>
  );
};
