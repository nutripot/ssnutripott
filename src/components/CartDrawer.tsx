import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOrderNow: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOrderNow,
}) => {
  const totalAmountInr = items.reduce(
    (sum, item) => sum + (item.product.inrPrice || Math.round(item.product.rawPrice * 80)) * item.quantity,
    0
  );

  const totalAmountUsd = items.reduce(
    (sum, item) => sum + item.product.rawPrice * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#63391F]/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white h-dvh sm:h-full shadow-2xl flex flex-col z-10 border-l border-[#D8B18A]/30"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-[#D8B18A]/20 flex items-center justify-between bg-[#F8F5EF]/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#8B4D27] flex items-center justify-center text-white">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#63391F]">
                    Your Harvest Basket
                  </h2>
                  <span className="text-[11px] text-[#B47A4D] font-medium">
                    {items.length} {items.length === 1 ? 'item' : 'items'} selected
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close basket"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#63391F] hover:bg-white transition-colors cursor-pointer border border-[#D8B18A]/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body: Selected products */}
            <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <div className="w-16 h-16 rounded-full bg-[#F8F5EF] text-[#B47A4D] flex items-center justify-center mb-3">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <p className="font-serif text-lg text-[#63391F] font-bold">
                    Your basket is empty
                  </p>
                  <p className="text-xs text-[#8B4D27]/80 mt-1 max-w-xs">
                    Explore our farm fresh eggs, traditional ragi java, and fresh sprouts to add pure nourishment to your day.
                  </p>
                </div>
              ) : (
                items.map((item) => {
                  const itemInrPrice = item.product.inrPrice || Math.round(item.product.rawPrice * 80);
                  const itemSubtotal = itemInrPrice * item.quantity;

                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-2 sm:gap-4 p-2.5 sm:p-3.5 rounded-2xl bg-[#F8F5EF]/60 border border-[#D8B18A]/25 items-center hover:bg-[#F8F5EF] transition-colors"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.alt}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover border border-[#D8B18A]/40 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-bold text-[#63391F] truncate">
                          {item.product.title}
                        </h4>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="text-xs font-bold text-[#8B4D27] tabular-nums">
                            ₹{itemInrPrice}
                          </span>
                          <span className="text-[11px] text-[#63391F]/60">
                            / {item.product.unit}
                          </span>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            aria-label={`Decrease quantity of ${item.product.title}`}
                            className="w-6 h-6 rounded-md bg-white border border-[#D8B18A]/60 flex items-center justify-center text-xs text-[#63391F] hover:bg-[#8B4D27] hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold font-sans tabular-nums px-1 min-w-[18px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            aria-label={`Increase quantity of ${item.product.title}`}
                            className="w-6 h-6 rounded-md bg-white border border-[#D8B18A]/60 flex items-center justify-center text-xs text-[#63391F] hover:bg-[#8B4D27] hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#8B4D27] tabular-nums block">
                            ₹{itemSubtotal}
                          </span>
                          <span className="text-[10px] text-[#63391F]/50 block">
                            (${ (item.product.rawPrice * item.quantity).toFixed(2) })
                          </span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-[#63391F]/50 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          aria-label={`Remove ${item.product.title}`}
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Summary with ORDER NOW button */}
            {items.length > 0 && (
              <div className="p-4 sm:p-6 border-t border-[#D8B18A]/25 bg-[#F8F5EF]/60 space-y-3">
                <div className="flex justify-between text-xs text-[#63391F]">
                  <span>Total Items</span>
                  <span className="font-bold tabular-nums">
                    {items.reduce((sum, item) => sum + item.quantity, 0)} units
                  </span>
                </div>

                <div className="flex justify-between text-xs text-[#63391F]">
                  <span>Farm Dispatch</span>
                  <span className="font-bold text-emerald-700">Direct From Soil (Fresh)</span>
                </div>

                <div className="pt-2 border-t border-[#D8B18A]/30 flex justify-between items-baseline">
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#63391F]/70 block">
                      Total Order Amount
                    </span>
                    <span className="text-[11px] text-[#B47A4D]">
                      (${totalAmountUsd.toFixed(2)})
                    </span>
                  </div>
                  <span className="tabular-nums font-serif text-2xl font-bold text-[#8B4D27]">
                    ₹{totalAmountInr}
                  </span>
                </div>

                {/* REPLACED: Proceed to Checkout is completely replaced with ORDER NOW */}
                <button
                  onClick={onOrderNow}
                  className="w-full py-3.5 px-6 rounded-full bg-[#8B4D27] hover:bg-[#63391F] text-white text-sm font-semibold tracking-wide flex items-center justify-center gap-2.5 shadow-lg shadow-[#8B4D27]/25 hover:shadow-xl hover:shadow-[#63391F]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer mt-2"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[10px] text-center text-[#63391F]/60">
                  Fast delivery details & WhatsApp confirmation on next step
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
