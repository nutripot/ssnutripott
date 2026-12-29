import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, ShoppingBag, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { Product } from '../types';

interface ExploreModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onShopNow: (product: Product) => void;
}

export const ExploreModal: React.FC<ExploreModalProps> = ({
  product,
  isOpen,
  onClose,
  onShopNow,
}) => {
  React.useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#63391F]/45 backdrop-blur-lg"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-2xl bg-white rounded-[28px] shadow-2xl border border-[#D8B18A]/40 overflow-hidden z-10 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] flex flex-col"
          >
            {/* Header with image preview */}
            <div className="relative h-36 sm:h-56 overflow-hidden bg-[#F8F5EF] shrink-0">
              <img
                src={product.image}
                alt={product.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#63391F]/90 via-[#63391F]/40 to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#63391F] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#D8B18A]">
                  SS NUTRIPOT · PRODUCT {product.number}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
                  {product.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F8F5EF]/90 italic font-serif">
                  {product.tagline}
                </p>
              </div>
            </div>

            {/* Scrollable details */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-6 flex-1 min-h-0">
              {/* Description */}
              <p className="text-sm leading-relaxed text-[#63391F]">
                {product.description}
              </p>

              {/* Nutrition Facts Grid */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B4D27] mb-3">
                  Nutritional Integrity (Per Standard Serving)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30">
                    <span className="text-[11px] text-[#63391F]/70 block">Energy</span>
                    <span className="font-serif text-base font-bold text-[#8B4D27]">
                      {product.nutrition.calories}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30">
                    <span className="text-[11px] text-[#63391F]/70 block">Protein</span>
                    <span className="font-serif text-base font-bold text-[#8B4D27]">
                      {product.nutrition.protein}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30">
                    <span className="text-[11px] text-[#63391F]/70 block">Carbs</span>
                    <span className="font-serif text-base font-bold text-[#8B4D27]">
                      {product.nutrition.carbs}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30">
                    <span className="text-[11px] text-[#63391F]/70 block">Healthy Fat</span>
                    <span className="font-serif text-base font-bold text-[#8B4D27]">
                      {product.nutrition.fat}
                    </span>
                  </div>
                </div>
                <div className="mt-2 text-xs text-[#8B4D27] font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#8B4D27]" />
                  <span>Highlight: {product.nutrition.keyHighlight}</span>
                </div>
              </div>

              {/* Sourcing & Storage Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#63391F] pt-2 border-t border-[#D8B18A]/25">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8B4D27] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Origin & Cultivation:</span>
                    <span className="text-[#63391F]/80">{product.details.origin}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8B4D27] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Shelf Life & Storage:</span>
                    <span className="text-[#63391F]/80">
                      {product.details.shelfLife} · {product.details.storage}
                    </span>
                  </div>
                </div>
              </div>

              {/* Chef / Serving Suggestion */}
              <div className="p-4 rounded-2xl bg-[#F8F5EF]/80 border border-[#D8B18A]/35">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#8B4D27] block mb-1">
                  How To Enjoy
                </span>
                <p className="text-xs text-[#63391F] leading-relaxed italic">
                  &ldquo;{product.details.servingSuggestion}&rdquo;
                </p>
              </div>

              {/* Certification tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {product.details.dietary.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#63391F] bg-white px-2.5 py-1 rounded-full border border-[#D8B18A]/40"
                  >
                    <CheckCircle className="w-3 h-3 text-[#8B4D27]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-3 sm:p-5 border-t border-[#D8B18A]/25 bg-[#F8F5EF]/50 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0">
              <div>
                <span className="text-xs text-[#63391F]/70 block">Direct Price</span>
                <span className="font-serif text-2xl font-bold text-[#8B4D27]">
                  {product.price}
                </span>
                <span className="text-xs text-[#63391F]/70 ml-1.5">/ {product.unit}</span>
              </div>

              <button
                onClick={() => {
                  onShopNow(product);
                  onClose();
                }}
                className="px-4 sm:px-6 py-3 rounded-full bg-[#8B4D27] hover:bg-[#63391F] text-white text-sm font-semibold tracking-wide flex items-center gap-2 shadow-md shadow-[#8B4D27]/25 transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Basket</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
