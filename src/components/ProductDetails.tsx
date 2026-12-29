import React from 'react';
import { motion, AnimatePresence, type Transition } from 'motion/react';
import { Product } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle2, ShoppingBag, ArrowUpRight } from 'lucide-react';

const DEFAULT_TRANSITION: Transition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
  delay: 0,
};

interface ProductDetailsProps {
  product: Product;
  currentIndex: number;
  totalProducts: number;
  direction: number;
  progressPercent: number;
  transitionKey?: string;
  transition?: Transition;
  onPrev: () => void;
  onNext: () => void;
  onSelectProduct: (index: number) => void;
  onShopNow: (product: Product) => void;
  onExplore: (product: Product) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  currentIndex,
  totalProducts,
  progressPercent,
  transitionKey,
  transition = DEFAULT_TRANSITION,
  onPrev,
  onNext,
  onSelectProduct,
  onShopNow,
  onExplore,
}) => {
  const activeKey = transitionKey ?? product.id;

  const containerVariants = {
    initial: { zIndex: 10 },
    animate: { zIndex: 10 },
    exit: { zIndex: 0, pointerEvents: 'none' as const },
  };

  const titleVariants = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0, transition },
    exit: { opacity: 0, y: -10, transition },
  };

  const fadeVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition },
    exit: { opacity: 0, transition },
  };

  return (
    <div className="flex flex-col justify-center py-3 sm:py-8 lg:py-12 max-w-xl">
      {/* Editorial Index Header & Auto-Timer Pill */}
      <div className="flex items-center flex-wrap sm:flex-nowrap gap-2 sm:gap-4 mb-3">
        <motion.span
          key={`idx-${activeKey}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="inline-block text-xs uppercase tracking-[0.25em] font-sans font-semibold text-[#8B4D27]"
        >
          Product {product.number} / 0{totalProducts}
        </motion.span>
        <span className="text-[#D8B18A]" aria-hidden="true">·</span>
        <span className="text-xs font-sans text-[#B47A4D] font-medium tracking-wide span-hover hover:text-[#8B4D27]">
          100% Organically Sourced
        </span>
      </div>

      {/* Dynamic Animated Content Container - Stacked grid avoids blank gap & layout shift */}
      <div className="grid relative">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeKey}
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="col-start-1 row-start-1 flex flex-col"
          >
            {/* Product Title */}
            <motion.h1
              variants={titleVariants}
              className="font-serif text-[clamp(1.6rem,6.8vw,1.875rem)] sm:text-4xl lg:text-5xl font-bold text-[#63391F] tracking-tight leading-[1.15] text-balance"
            >
              {product.title}
            </motion.h1>

            {/* Subtitle in Caramel */}
            <motion.p
              variants={fadeVariants}
              className="mt-2 text-base sm:text-lg font-serif italic text-[#B47A4D] font-medium"
            >
              {product.tagline}
            </motion.p>

            {/* Price display */}
            <motion.div
              variants={fadeVariants}
              className="mt-4 flex items-baseline gap-2.5"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#8B4D27] tabular-nums">
                {product.price}
              </span>
              <span className="text-xs sm:text-sm font-sans text-[#63391F]/70">
                / {product.unit}
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeVariants}
              className="mt-4 text-sm sm:text-base leading-relaxed text-[#63391F]/85 font-sans"
            >
              {product.description}
            </motion.p>

            {/* Benefits List */}
            <motion.div variants={fadeVariants} className="mt-5 space-y-2.5">
              <h2 className="text-xs font-sans font-bold uppercase tracking-wider text-[#63391F]/90">
                Key Health Benefits
              </h2>
              <ul className="space-y-2">
                {product.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className="group/benefit flex items-center gap-2.5 text-xs sm:text-sm text-[#63391F] font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8B4D27] shrink-0 transition-transform duration-300 group-hover/benefit:scale-110" />
                    <span className="transition-colors duration-250 group-hover/benefit:text-[#8B4D27]">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Buttons: Shop Now & Explore Product */}
      <div className="mt-5 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-4">
        {/* Shop Now Primary Button */}
        <button
          onClick={() => onShopNow(product)}
          className="group min-w-0 px-2.5 sm:px-7 py-3 rounded-full bg-[#8B4D27] hover:bg-[#63391F] text-white text-[11px] sm:text-sm font-semibold tracking-wide flex justify-center sm:justify-start items-center gap-1 sm:gap-2.5 transition-all duration-200 shadow-md shadow-[#8B4D27]/25 hover:shadow-lg hover:shadow-[#63391F]/30 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">Shop Now</span>
        </button>

        {/* Explore Product Secondary Button */}
        <button
          onClick={() => onExplore(product)}
          className="group min-w-0 px-2.5 sm:px-7 py-3 rounded-full border-2 border-[#D8B18A] hover:border-[#8B4D27] bg-[#F8F5EF]/60 hover:bg-white text-[#63391F] text-[11px] sm:text-sm font-semibold tracking-wide flex justify-center sm:justify-start items-center gap-1 sm:gap-2 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
        >
          <span className="transition-colors duration-250 group-hover:text-[#8B4D27]">Explore Product</span>
          <ArrowUpRight className="w-4 h-4 text-[#B47A4D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Navigation Controls & Progress Indicator */}
      <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-[#D8B18A]/30 flex items-center justify-between">
        {/* Previous and Next Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={onPrev}
            aria-label="Previous product"
            className="w-10 h-10 rounded-full border border-[#D8B18A]/70 flex items-center justify-center text-[#63391F] hover:bg-[#8B4D27] hover:text-white hover:border-[#8B4D27] transition-colors cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={onNext}
            aria-label="Next product"
            className="w-10 h-10 rounded-full border border-[#D8B18A]/70 flex items-center justify-center text-[#63391F] hover:bg-[#8B4D27] hover:text-white hover:border-[#8B4D27] transition-colors cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>


      </div>
    </div>
  );
};


export const ProductProgress: React.FC<Pick<ProductDetailsProps, 'product' | 'currentIndex' | 'totalProducts' | 'progressPercent' | 'transitionKey' | 'transition' | 'onSelectProduct'>> = ({ product, currentIndex, totalProducts, progressPercent, transitionKey, transition = DEFAULT_TRANSITION, onSelectProduct }) => {
  const activeKey = transitionKey ?? product.id;
  return (
      
        <div className="flex items-center gap-4">
          {/* Interactive Pagination Dots */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalProducts }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => onSelectProduct(idx)}
                aria-label={`Go to product ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 h-2 bg-[#8B4D27]'
                    : 'w-2 h-2 bg-[#D8B18A]/50 hover:bg-[#B47A4D]'
                }`}
              />
            ))}
          </div>

          {/* Auto-Slide Progress Bar */}
          <div className="w-14 h-1.5 bg-[#D8B18A]/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#8B4D27] rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex flex-col items-end">
            <motion.span
              key={`counter-${activeKey}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={transition}
              className="inline-block font-serif text-lg font-bold text-[#63391F] tabular-nums tracking-wider"
            >
              {product.number} <span className="text-[#D8B18A] font-normal">/</span> 0{totalProducts}
            </motion.span>
          </div>
        </div>
  );
};
