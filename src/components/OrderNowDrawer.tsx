import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Phone,
  Truck,
  ShoppingBag,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle2,
  Leaf,
  Clock,
  Sparkles,
  Check,
} from 'lucide-react';
import { CartItem } from '../types';
import { PRODUCTS } from '../data/products';
import {
  BUSINESS_WHATSAPP_NUMBER,
  BUSINESS_DISPLAY_PHONE,
  buildWhatsAppUrl,
  OrderCustomerDetails,
  OrderItemSummary,
} from '../config/whatsapp';

interface OrderNowDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart?: () => void;
}

export const OrderNowDrawer: React.FC<OrderNowDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
}) => {
  // Delivery Type: Doorstep Delivery vs Takeaway / Counter Pickup
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'takeaway'>('delivery');

  // Customer form details
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    address: '',
    instructions: '',
  });

  // Validation & feedback state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showWhatsAppSentBanner, setShowWhatsAppSentBanner] = useState(false);

  // Map each product in the menu to its selected quantity from items
  const getItemQuantity = (productId: string): number => {
    const found = items.find((item) => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  // Grand total calculation dynamically across all products
  const totalAmountInr = PRODUCTS.reduce((sum, product) => {
    const qty = getItemQuantity(product.id);
    const price = product.inrPrice || Math.round(product.rawPrice * 80);
    return sum + price * qty;
  }, 0);

  // Total quantity of all selected units
  const totalUnitsSelected = PRODUCTS.reduce((sum, product) => {
    return sum + getItemQuantity(product.id);
  }, 0);

  // Validation function
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, '');
    if (!cleanMobile) {
      newErrors.mobileNumber = 'Please enter your mobile number';
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      newErrors.mobileNumber = 'Enter a valid 10-digit Indian mobile number';
    }

    if (deliveryType === 'delivery') {
      if (!formData.address.trim()) {
        newErrors.address = 'Delivery address is required for doorstep delivery';
      } else if (formData.address.trim().length < 6) {
        newErrors.address = 'Please enter complete address (House/Flat, Street, Area)';
      }
    }

    if (totalUnitsSelected === 0) {
      newErrors.items = 'Please select a quantity for at least one item from the menu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (hasSubmitted) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  // WhatsApp Order Submission
  const handleOrderOnWhatsApp = () => {
    setHasSubmitted(true);
    if (!validate()) {
      const firstKey = Object.keys(errors)[0] || (totalUnitsSelected === 0 ? 'drawer-order-summary' : 'drawer-fullName');
      const el = document.getElementById(firstKey);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    // Filter only products that have quantity > 0
    const orderItems: OrderItemSummary[] = PRODUCTS.filter((prod) => getItemQuantity(prod.id) > 0).map((prod) => {
      const qty = getItemQuantity(prod.id);
      const price = prod.inrPrice || Math.round(prod.rawPrice * 80);
      return {
        name: prod.title,
        quantity: qty,
        pricePerItem: price,
        subtotal: price * qty,
      };
    });

    const customerDetails: OrderCustomerDetails = {
      fullName: formData.fullName.trim(),
      mobileNumber: formData.mobileNumber.trim().replace(/\D/g, ''),
      orderType: deliveryType,
      address: deliveryType === 'delivery' ? formData.address.trim() : undefined,
      instructions: formData.instructions.trim() || undefined,
    };

    const whatsappUrl = buildWhatsAppUrl(
      customerDetails,
      orderItems,
      totalAmountInr,
      BUSINESS_WHATSAPP_NUMBER
    );

    setShowWhatsAppSentBanner(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dark Backdrop keeping website visible underneath */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F140E]/65 backdrop-blur-sm"
          />

          {/* Slide-in Order Now Drawer Overlay */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="relative w-full max-w-xl sm:max-w-2xl bg-[#FAF7F2] h-dvh sm:h-full shadow-2xl flex flex-col z-10 border-l border-[#8B4D27]/30 text-[#63391F]"
          >
            {/* 1. PREMIUM DARK HEADER (Matches Reference Screenshot) */}
            <div className="w-full bg-[#1F140E] text-white border-b border-[#8B4D27]/40 shadow-md p-3 sm:p-5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3">
                <img src="/assets/nutripot-brand-mark.png" alt="SS NUTRIPOT" className="w-10 h-10 rounded-lg object-contain shrink-0" />
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#F8F5EF] leading-tight">
                    Quick Order on WhatsApp
                  </h2>
                  <p className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#D8B18A] font-semibold">
                    SS NUTRIPOT · PURE &amp; WHOLESOME
                  </p>
                </div>
              </div>

              {/* Close (×) Button */}
              <button
                onClick={onClose}
                aria-label="Close Order Now"
                className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer border border-white/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain p-3 sm:p-6 space-y-5">
              {/* WhatsApp Sent Feedback Notice Banner */}
              {showWhatsAppSentBanner && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-xs">
                    <h4 className="font-serif font-bold text-sm text-emerald-950">
                      WhatsApp Order Pre-Filled!
                    </h4>
                    <p className="text-emerald-800 mt-0.5 leading-relaxed">
                      Your order has been loaded for <span className="font-bold underline">{BUSINESS_DISPLAY_PHONE}</span>.
                      Please tap <strong>&ldquo;Send&rdquo;</strong> in WhatsApp to submit to our farm store.
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={handleOrderOnWhatsApp}
                        className="px-3 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-semibold hover:bg-emerald-800 cursor-pointer"
                      >
                        Re-open WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. DELIVERY OPTIONS (Doorstep Delivery vs Takeaway / Counter Pickup) */}
              <div className="bg-white rounded-2xl border border-[#D8B18A]/35 p-4 sm:p-5 shadow-sm">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#8B4D27] block mb-2.5">
                  Delivery Option
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Option 1: Doorstep Delivery */}
                  <div
                    onClick={() => setDeliveryType('delivery')}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                      deliveryType === 'delivery'
                        ? 'border-[#8B4D27] bg-[#F8F5EF] shadow-sm'
                        : 'border-[#D8B18A]/30 hover:border-[#8B4D27]/50 bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        deliveryType === 'delivery'
                          ? 'bg-[#8B4D27] text-white'
                          : 'bg-[#F8F5EF] text-[#8B4D27]'
                      }`}
                    >
                      <Truck className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-[#63391F]">
                          Doorstep Delivery
                        </h4>
                        {deliveryType === 'delivery' && (
                          <span className="w-2 h-2 rounded-full bg-[#8B4D27]" />
                        )}
                      </div>
                      <p className="text-[10px] text-[#63391F]/70">
                        Delivered fresh to your home
                      </p>
                    </div>
                  </div>

                  {/* Option 2: Takeaway / Counter Pickup */}
                  <div
                    onClick={() => setDeliveryType('takeaway')}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                      deliveryType === 'takeaway'
                        ? 'border-[#8B4D27] bg-[#F8F5EF] shadow-sm'
                        : 'border-[#D8B18A]/30 hover:border-[#8B4D27]/50 bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        deliveryType === 'takeaway'
                          ? 'bg-[#8B4D27] text-white'
                          : 'bg-[#F8F5EF] text-[#8B4D27]'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-[#63391F]">
                          Takeaway / Pickup
                        </h4>
                        {deliveryType === 'takeaway' && (
                          <span className="w-2 h-2 rounded-full bg-[#8B4D27]" />
                        )}
                      </div>
                      <p className="text-[10px] text-[#63391F]/70">
                        Collect at farm store counter
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. ORDER SUMMARY: ALL AVAILABLE PRODUCTS FROM MENU (Showing 4 items at a time with vertical scroll) */}
              <div id="drawer-order-summary" className="bg-white rounded-2xl border border-[#D8B18A]/35 p-4 sm:p-5 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D8B18A]/20">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-base font-bold text-[#63391F]">
                        Order Summary
                      </h3>
                      <span className="text-[10px] font-semibold text-[#8B4D27] bg-[#8B4D27]/10 px-2 py-0.5 rounded-full">
                        4 of {PRODUCTS.length} shown · Scroll for more
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8B4D27] mt-0.5">
                      Select items &amp; quantities directly from our fresh harvest menu
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] font-bold text-[#8B4D27] bg-[#F8F5EF] px-2.5 py-1 rounded-full border border-[#D8B18A]/40">
                      {totalUnitsSelected} {totalUnitsSelected === 1 ? 'unit' : 'units'} selected
                    </span>
                  </div>
                </div>

                {errors.items && (
                  <div className="mb-3 p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errors.items}</span>
                  </div>
                )}

                {/* FIXED-HEIGHT VERTICALLY SCROLLABLE PRODUCT LIST CONTAINER (EXACTLY 4 ITEMS VISIBLE AT A TIME) */}
                <div className="h-[342px] sm:h-[366px] overflow-y-auto pr-1.5 sm:pr-2 space-y-2.5 custom-scrollbar" style={{ overscrollBehaviorY: 'auto' }}>
                  {PRODUCTS.map((product) => {
                    const quantity = getItemQuantity(product.id);
                    const inrPrice = product.inrPrice || Math.round(product.rawPrice * 80);
                    const subtotal = inrPrice * quantity;
                    const isSelected = quantity > 0;

                    return (
                      <div
                        key={product.id}
                        className={`min-h-[78px] sm:h-[84px] shrink-0 flex items-center justify-between gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl border transition-all duration-200 ${
                          isSelected
                            ? 'bg-[#F8F5EF] border-[#8B4D27]/40 shadow-xs'
                            : 'bg-white border-[#D8B18A]/30 hover:border-[#D8B18A]/60'
                        }`}
                      >
                        {/* Left: Product Image & Details */}
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                          <div className="relative shrink-0">
                            <img
                              src={product.image}
                              alt={product.alt}
                              referrerPolicy="no-referrer"
                              className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl object-cover border border-[#D8B18A]/40"
                            />
                            {isSelected && (
                              <div className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#8B4D27] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                                <Check className="w-3 h-3" />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-serif font-bold text-xs sm:text-sm text-[#63391F] truncate">
                                {product.title}
                              </h4>
                            </div>

                            <p className="text-[11px] font-semibold text-[#8B4D27] mt-0.5">
                              ₹{inrPrice} <span className="font-normal text-[#63391F]/70">/ {product.unit}</span>
                            </p>

                            <p className="text-[10px] text-[#B47A4D] font-medium truncate mt-0.5 flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5 text-[#B47A4D] shrink-0" />
                              <span>{product.benefits[0] || product.nutrition.keyHighlight}</span>
                            </p>
                          </div>
                        </div>

                        {/* Right: Quantity Selector & Subtotal */}
                        <div className="flex flex-col items-end gap-1 shrink-0 pl-1">
                          {/* Quantity Selector Stepper */}
                          <div className="flex items-center gap-1.5 bg-white px-2 py-0.5 sm:py-1 rounded-full border border-[#D8B18A]/60 shadow-xs">
                            <button
                              onClick={() => onUpdateQuantity(product.id, -1)}
                              disabled={quantity === 0}
                              aria-label={`Decrease ${product.title}`}
                              className={`w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-colors ${
                                quantity === 0
                                  ? 'text-gray-300 cursor-not-allowed'
                                  : 'text-[#63391F] hover:bg-[#8B4D27] hover:text-white cursor-pointer'
                              }`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>

                            <span
                              className={`text-xs font-bold tabular-nums min-w-[18px] text-center ${
                                isSelected ? 'text-[#8B4D27]' : 'text-gray-400'
                              }`}
                            >
                              {quantity}
                            </span>

                            <button
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              aria-label={`Increase ${product.title}`}
                              className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full text-[#63391F] hover:bg-[#8B4D27] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Item Subtotal Calculation */}
                          <div className="text-right">
                            {isSelected ? (
                              <span className="font-serif font-bold text-xs sm:text-sm text-[#8B4D27] tabular-nums block">
                                ₹{subtotal}
                              </span>
                            ) : (
                              <span className="text-[10px] text-[#63391F]/40 block">
                                Tap + to add
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subtle Scroll Hint */}
                <div className="mt-2 flex items-center justify-between text-[10px] text-[#8B4D27]/80 px-1">
                  <span className="flex items-center gap-1 font-medium">
                    <span>↕ Scroll inside list to see all {PRODUCTS.length} harvest items</span>
                  </span>
                  <span className="text-[#63391F]/60">
                    Showing 4 items at a time
                  </span>
                </div>

                {/* Subtotal & Summary Breakdown */}
                <div className="mt-4 pt-3.5 border-t border-[#D8B18A]/25 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#63391F]/80">
                    <span>Selected Harvest Items:</span>
                    <span className="font-bold text-[#63391F] tabular-nums">
                      {totalUnitsSelected} {totalUnitsSelected === 1 ? 'unit' : 'units'}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#63391F]/80">
                    <span>Order Fulfilment:</span>
                    <span className="font-semibold text-[#8B4D27]">
                      {deliveryType === 'delivery' ? 'Doorstep Delivery' : 'Takeaway Pickup'}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#D8B18A]/25 flex justify-between items-baseline">
                    <span className="font-serif font-bold text-sm text-[#63391F]">
                      Subtotal Amount:
                    </span>
                    <span className="font-serif font-bold text-lg text-[#8B4D27] tabular-nums">
                      ₹{totalAmountInr}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4. CUSTOMER INFORMATION FORM */}
              <div className="bg-white rounded-2xl border border-[#D8B18A]/35 p-4 sm:p-5 shadow-sm">
                <div className="pb-3 mb-3 border-b border-[#D8B18A]/20">
                  <h3 className="font-serif text-base font-bold text-[#63391F]">
                    Customer Details
                  </h3>
                  <span className="text-[10px] text-[#8B4D27]">
                    {deliveryType === 'delivery'
                      ? 'Address is mandatory for doorstep delivery'
                      : 'Takeaway pickup · Address is optional'}
                  </span>
                </div>

                <div className="space-y-3.5 text-xs">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label htmlFor="drawer-fullName" className="font-bold text-[#63391F]">
                      Full Name *
                    </label>
                    <input
                      id="drawer-fullName"
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/20'
                          : 'border-[#D8B18A]/70 focus:ring-[#8B4D27] bg-[#FCFAF6]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-600 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <label htmlFor="drawer-mobileNumber" className="font-bold text-[#63391F]">
                      Mobile Number * (10-Digit WhatsApp)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#8B4D27]/70">
                        +91
                      </span>
                      <input
                        id="drawer-mobileNumber"
                        type="tel"
                        maxLength={10}
                        placeholder="9876543210"
                        value={formData.mobileNumber}
                        onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                        className={`w-full pl-11 pr-3 py-2 rounded-xl border text-xs sm:text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 tabular-nums ${
                          errors.mobileNumber
                            ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/20'
                            : 'border-[#D8B18A]/70 focus:ring-[#8B4D27] bg-[#FCFAF6]'
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p className="text-[11px] text-rose-600 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.mobileNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label htmlFor="drawer-address" className="font-bold text-[#63391F]">
                        Delivery Address {deliveryType === 'delivery' ? '*' : '(Optional for Takeaway)'}
                      </label>
                      {deliveryType === 'takeaway' && (
                        <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                          Pickup at Counter
                        </span>
                      )}
                    </div>
                    <textarea
                      id="drawer-address"
                      rows={2}
                      placeholder={
                        deliveryType === 'delivery'
                          ? 'House/Flat No., Street, Landmark, Area & PIN Code...'
                          : 'Optional for takeaway...'
                      }
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 ${
                        errors.address
                          ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/20'
                          : 'border-[#D8B18A]/70 focus:ring-[#8B4D27] bg-[#FCFAF6]'
                      }`}
                    />
                    {errors.address && (
                      <p className="text-[11px] text-rose-600 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  {/* Special Instructions */}
                  <div className="space-y-1">
                    <label htmlFor="drawer-instructions" className="font-bold text-[#63391F]">
                      Special Instructions (Optional)
                    </label>
                    <input
                      id="drawer-instructions"
                      type="text"
                      placeholder="e.g. Call before delivery, morning harvest preference..."
                      value={formData.instructions}
                      onChange={(e) => handleInputChange('instructions', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#D8B18A]/70 text-xs sm:text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 focus:ring-[#8B4D27] bg-[#FCFAF6]"
                    />
                  </div>
                </div>
              </div>

              {/* Fresh Dispatch Note */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8F5EF] border border-[#D8B18A]/30 text-[11px] text-[#8B4D27]">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Orders sent directly to WhatsApp are prepared immediately with today&apos;s morning harvest.</span>
              </div>
            </div>

            {/* 5. STICKY ACTION BAR AT BOTTOM (Matches Reference Screenshot) */}
            <div className="p-3 sm:p-4 bg-white border-t border-[#D8B18A]/35 shadow-[0_-6px_20px_rgba(99,57,31,0.08)] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Total Amount */}
              <div className="flex items-baseline justify-between sm:justify-start w-full sm:w-auto gap-2">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#63391F]/70">
                  Total Amount:
                </span>
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#8B4D27] tabular-nums">
                  ₹{totalAmountInr}
                </span>
              </div>

              {/* Action Buttons: Call Restaurant + Green Order on WhatsApp */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={`tel:${BUSINESS_DISPLAY_PHONE.replace(/\s+/g, '')}`}
                  className="flex-1 sm:flex-initial py-2.5 px-3.5 rounded-xl border border-[#D8B18A] bg-[#F8F5EF] hover:bg-white text-[#63391F] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8B4D27]" />
                  <span>Call Restaurant</span>
                </a>

                <button
                  onClick={handleOrderOnWhatsApp}
                  className="flex-1 sm:flex-initial py-2.5 px-4 sm:px-5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 transition-all cursor-pointer whitespace-nowrap active:scale-95"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="fill-current"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
