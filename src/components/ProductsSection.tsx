import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { ShoppingBag, ArrowUpRight, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { RevealSpan, WordReveal } from './AnimatedSpan';

interface ProductsSectionProps {
  products: Product[];
  onSelectProduct: (index: number) => void;
  onShopNow: (product: Product) => void;
  onExplore: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ products, onSelectProduct, onShopNow, onExplore }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const categories = [
    { id: 'all', label: 'All Harvests' },
    { id: 'protein', label: 'Protein & Eggs' },
    { id: 'grains', label: 'Heritage Millets & Oats' },
    { id: 'fresh', label: 'Sprouts & Artisanal Toast' },
  ];
  const handleAddToCartWithFeedback = (product: Product) => {
    onShopNow(product);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1800);
  };
  const filteredProducts = products.filter((p) => {
    if (selectedCategory === 'protein') return p.id === 'eggs' || p.id === 'bread-omlet';
    if (selectedCategory === 'grains') return p.id === 'ragi-java' || p.id === 'ragi-idly' || p.id === 'oats-bowl';
    if (selectedCategory === 'fresh') return p.id === 'sprouts' || p.id === 'banana-toast';
    return true;
  });
  // Edge neighbors fill the first and final views without adding extra scroll after the last real slide.
  const slides = filteredProducts.length > 1
    ? [filteredProducts[filteredProducts.length - 1], ...filteredProducts, filteredProducts[0]]
    : filteredProducts;

  useEffect(() => {
    const runway = runwayRef.current;
    const pin = pinRef.current;
    const track = carouselRef.current;
    if (!runway || !pin || !track) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 768px)');
    let distance = 0, scrollDistance = 0, top = 0, frame = 0;
    let target = 0, position = 0, lastTime = 0;
    let enabled = false;
    const cards = () => Array.from(track.children) as HTMLElement[];
    const clearDepth = () => cards().forEach(card => {
      card.style.transform = '';
      card.style.zIndex = '';
      card.style.boxShadow = '';
    });
    const paintDepth = () => {
      const center = track.clientWidth / 2 + track.scrollLeft;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
      for (const card of cards()) {
        if (!card.offsetWidth) continue;
        const delta = card.offsetLeft + card.offsetWidth / 2 - center;
        const relative = Math.max(-1, Math.min(1, delta / (card.offsetWidth + gap)));
        const raw = 1 - Math.abs(relative);
        const focus = raw * raw * (3 - 2 * raw);
        const lift = 4 - 8 * focus;
        const depth = -400 + 500 * focus;
        const spread = relative * card.offsetWidth * 0.09 * (1 - focus);
        card.style.transform = 'perspective(1100px) translateX(' + spread + 'px) translateY(' + lift + 'px) translateZ(' + depth + 'px)';
        card.style.zIndex = String(Math.round(focus * 100));
        card.style.boxShadow = '0 ' + (8 + 18 * focus) + 'px ' + (18 + 30 * focus) + 'px rgba(99,57,31,' + (0.07 + 0.19 * focus) + ')';
      }
    };
    const tick = (time: number) => {
      frame = 0;
      if (!enabled) return;
      const dt = lastTime ? Math.min(40, time - lastTime) : 16.7;
      lastTime = time;
      position += (target - position) * (1 - Math.exp(-dt / 48));
      if (Math.abs(target - position) < 0.5) position = target;
      track.scrollLeft = position;
      paintDepth();
      if (position !== target) frame = requestAnimationFrame(tick);
      else lastTime = 0;
    };
    const onScroll = () => {
      if (!enabled) return;
      const travel = top - runway.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, travel / scrollDistance));
      target = progress * distance;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onTrackScroll = () => { if (enabled) paintDepth(); };
    const measure = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0; lastTime = 0;
      clearDepth();
      distance = Math.max(0, track.scrollWidth - track.clientWidth);
      enabled = wide.matches && !reducedMotion.matches && distance > 1;
      if (enabled) {
        const height = pin.getBoundingClientRect().height;
        const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
        top = Math.min(headerHeight + 10, window.innerHeight - height - 12);
        scrollDistance = distance * 1.22;
        pin.style.position = 'sticky';
        pin.style.top = top + 'px';
        runway.style.minHeight = (height + scrollDistance) + 'px';
        const progress = Math.max(0, Math.min(1, (top - runway.getBoundingClientRect().top) / scrollDistance));
        position = target = progress * distance;
        track.scrollLeft = position;
        paintDepth();
      } else {
        pin.style.position = ''; pin.style.top = ''; runway.style.minHeight = '';
      }
    };
    const resize = new ResizeObserver(measure);
    resize.observe(pin); resize.observe(track);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    track.addEventListener('scroll', onTrackScroll, { passive: true });
    reducedMotion.addEventListener('change', measure);
    wide.addEventListener('change', measure);
    measure();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      track.removeEventListener('scroll', onTrackScroll);
      reducedMotion.removeEventListener('change', measure);
      wide.removeEventListener('change', measure);
      clearDepth();
      pin.style.position = ''; pin.style.top = ''; runway.style.minHeight = '';
    };
  }, [selectedCategory, filteredProducts.length]);

  return (
    <section id="products" className="scroll-mt-24 sm:scroll-mt-0 py-10 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#D8B18A]/25 bg-[#FCFAF6]/60">
      <div ref={runwayRef}>
        <div ref={pinRef} className="relative">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <RevealSpan variant="blur" className="text-xs uppercase tracking-[0.25em] font-sans font-semibold span-shimmer">Pure Nutritional Pantry</RevealSpan>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#63391F] tracking-tight"><WordReveal text="Curated Farm-To-Table Harvests" delay={0.08} /></h2>
            <p className="mt-3 text-sm sm:text-base text-[#63391F]/80 max-w-2xl mx-auto leading-relaxed">Every product from SS NUTRIPOT is harvested in small, careful batches, free from chemical enhancers, synthetic pesticides, or preservatives.</p>
            <div className="mt-6 grid grid-cols-2 sm:inline-flex max-w-full sm:overflow-x-auto items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white border border-[#D8B18A]/35 shadow-sm">
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`px-2 sm:px-5 py-2.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-normal sm:whitespace-nowrap ${selectedCategory === cat.id ? 'bg-[#8B4D27] text-white shadow-sm' : 'text-[#63391F]/80 hover:text-[#63391F] hover:bg-[#F8F5EF]'}`}>{cat.label}</button>
              ))}
            </div>
          </div>
          <div ref={carouselRef} role="region" aria-label="Scrollable product collection" tabIndex={0} className="relative flex items-stretch gap-5 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 overflow-x-auto overflow-y-hidden snap-x snap-mandatory md:snap-none py-7 -my-7 md:py-14 md:-my-14 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {slides.map((product, slideIndex) => {
              const originalIndex = products.findIndex(p => p.id === product.id);
              const isAdded = addedProductId === product.id;
              const isEdge = filteredProducts.length > 1 && (slideIndex === 0 || slideIndex === slides.length - 1);
              return (
                <div key={product.id + '-' + slideIndex} className={`group relative bg-white rounded-[28px] border border-[#D8B18A]/35 p-4 sm:p-5 md:p-6 flex-col justify-between shadow-[0_10px_30px_rgba(99,57,31,0.06)] shrink-0 w-full snap-center md:snap-align-none md:w-[calc((100%_-_2.5rem)/3)] will-change-transform ${isEdge ? 'hidden md:flex motion-reduce:hidden' : 'flex'}`}>
                  <div>
                    <div onClick={() => onSelectProduct(originalIndex)} className="relative aspect-square md:aspect-auto md:h-[clamp(180px,30vh,360px)] w-full rounded-2xl overflow-hidden bg-[#F8F5EF] cursor-pointer border border-[#D8B18A]/25 mb-5">
                      <img src={product.image} alt={product.alt} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none" />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-[#8B4D27] border border-[#D8B18A]/30">Product {product.number}</div>
                      <div className="absolute bottom-3 right-3 bg-[#63391F]/85 backdrop-blur-md text-white text-[10px] font-medium px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">View Product Details</div>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B47A4D] transition-colors duration-300 group-hover:text-[#8B4D27]">{product.tagline}</span>
                      <span className="font-serif font-bold text-lg text-[#8B4D27] tabular-nums transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-right group-hover:scale-105">{product.price}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#63391F] mt-1 group-hover:text-[#8B4D27] transition-colors">{product.title}</h3>
                    <p className="mt-2 text-xs text-[#63391F]/80 leading-relaxed line-clamp-2">{product.description}</p>
                    <div className="mt-4 pt-3 border-t border-[#D8B18A]/25 flex items-center gap-1.5 text-xs text-[#8B4D27] font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-[#B47A4D] transition-transform duration-300 group-hover:scale-110" />
                      <RevealSpan variant="slide-x" duration={0.45} className="transition-colors duration-250 group-hover:text-[#63391F]">{product.nutrition.keyHighlight}</RevealSpan>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#D8B18A]/20 flex items-center gap-2.5">
                    <button onClick={() => handleAddToCartWithFeedback(product)} className={`flex-1 py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${isAdded ? 'bg-emerald-700 text-white' : 'bg-[#8B4D27] hover:bg-[#63391F] text-white hover:shadow-md'}`}>
                      {isAdded ? <><Check className="w-3.5 h-3.5" /><span>Added to Basket</span></> : <><ShoppingBag className="w-3.5 h-3.5" /><span>Add to Basket</span></>}
                    </button>
                    <button onClick={() => onExplore(product)} title="Nutritional Breakdown" className="w-10 h-10 rounded-full border border-[#D8B18A]/70 flex items-center justify-center text-[#63391F] hover:bg-[#F8F5EF] hover:border-[#8B4D27] transition-colors cursor-pointer shrink-0"><ArrowUpRight className="w-4 h-4 text-[#B47A4D]" /></button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-16 w-full rounded-3xl bg-gradient-to-r from-[#63391F] to-[#8B4D27] p-5 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[#D8B18A] text-xs font-semibold uppercase tracking-wider"><ShieldCheck className="w-4 h-4" /><RevealSpan variant="slide-x">The Nutripot Farm Guarantee</RevealSpan></div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold">Dispatched Within 24 Hours of Harvest</h3>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl">We never store eggs or sprouted grains in prolonged cold rooms. Everything is packed fresh to ensure optimal vitality, enzyme potency, and crisp taste.</p>
        </div>
        <button onClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="px-6 py-3 rounded-full bg-white text-[#63391F] font-semibold text-xs sm:text-sm hover:bg-[#F8F5EF] transition-all whitespace-nowrap shadow-md cursor-pointer shrink-0">Schedule Daily Delivery</button>
      </div>
    </section>
  );
};
