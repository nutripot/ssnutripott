import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currentProductIndex: number;
  onSelectProduct: (index: number) => void;
  onShopNow: (product: Product) => void;
}

export const ProductsDrawer: React.FC<ProductsDrawerProps> = ({
  isOpen,
  onClose,
  products,
  currentProductIndex,
  onSelectProduct,
  onShopNow,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#63391F]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-2xl bg-white rounded-[28px] shadow-2xl border border-[#D8B18A]/40 overflow-hidden z-10 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#D8B18A]/25">
              <div>
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#8B4D27]">
                  SS NUTRIPOT CATALOGUE
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#63391F]">
                  Curated Pure Harvests
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#63391F] hover:bg-[#F8F5EF] transition-colors border border-[#D8B18A]/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-4">
              {products.map((item, idx) => {
                const isActive = idx === currentProductIndex;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectProduct(idx);
                      onClose();
                    }}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#F8F5EF] border-[#8B4D27] shadow-md shadow-[#8B4D27]/10'
                        : 'border-[#D8B18A]/40 hover:border-[#8B4D27]/60 hover:bg-[#F8F5EF]/40'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-full object-cover border border-[#D8B18A]/50"
                        />
                        <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[#8B4D27] text-white text-[10px] font-bold flex items-center justify-center">
                          {item.number}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-base text-[#63391F]">
                            {item.title}
                          </h4>
                          {isActive && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#8B4D27] text-white">
                              Active Showcase
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#B47A4D] font-serif italic mt-0.5">
                          {item.tagline}
                        </p>
                        <p className="text-xs text-[#63391F]/70 mt-1 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0 ml-4">
                      <span className="font-serif font-bold text-base text-[#8B4D27]">
                        {item.price}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onShopNow(item);
                          onClose();
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-[#8B4D27] text-white text-xs font-semibold hover:bg-[#63391F] transition-colors flex items-center gap-1 shadow-sm"
                      >
                        <span>Add</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#D8B18A]/25 flex items-center justify-between text-xs text-[#8B4D27]">
              <span>Select any product to load its interactive orbital stage.</span>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full border border-[#D8B18A] text-[#63391F] hover:bg-[#F8F5EF]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
