import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (index: number) => void;
  onShopNow: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onShopNow,
}) => {
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.benefits.some((b) => b.toLowerCase().includes(q))
    );
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-2 sm:px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#63391F]/40 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#D8B18A]/40 overflow-hidden z-10"
          >
            {/* Input Header */}
            <div className="p-4 sm:p-5 border-b border-[#D8B18A]/25 flex items-center gap-3 bg-[#F8F5EF]/70">
              <Search className="w-5 h-5 text-[#8B4D27]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, protein, calcium, sprouts, recipes..."
                autoFocus
                className="flex-1 min-w-0 bg-transparent border-none text-[#63391F] placeholder-[#8B4D27]/50 text-base font-sans focus:outline-none"
              />
              <button
                onClick={onClose}
                className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[#63391F] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Suggestions / Results */}
            <div className="p-2 sm:p-6 max-h-[calc(100dvh-8rem)] sm:max-h-[60vh] overflow-y-auto space-y-3">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#8B4D27]/70 mb-2">
                {query ? 'Matching Harvests' : 'Featured Nutrition Products'}
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-8 text-sm text-[#8B4D27]">
                  No harvest found for &quot;{query}&quot;. Try searching for &quot;eggs&quot;, &quot;ragi&quot;, or &quot;sprouts&quot;.
                </div>
              ) : (
                filtered.map((item) => {
                  const productIdx = products.findIndex((p) => p.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 p-2 sm:p-3 rounded-2xl hover:bg-[#F8F5EF] transition-colors border border-transparent hover:border-[#D8B18A]/30 group cursor-pointer"
                      onClick={() => {
                        onSelectProduct(productIdx);
                        onClose();
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                        <img
                          src={item.image}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 rounded-xl object-cover border border-[#D8B18A]/30"
                        />
                        <div>
                          <h4 className="font-serif font-bold text-sm text-[#63391F] group-hover:text-[#8B4D27] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#B47A4D]">{item.tagline}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                        <span className="font-serif font-bold text-sm text-[#8B4D27]">
                          {item.price}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onShopNow(item);
                            onClose();
                          }}
                          className="px-2 sm:px-3 py-1.5 rounded-full bg-[#8B4D27] text-white text-xs font-semibold hover:bg-[#63391F] flex items-center gap-1"
                        >
                          <span>Add</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
