import React, { useState } from 'react';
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

interface OrderNowPageProps {
  items: CartItem[];
  onBackToStore: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart?: () => void;
}

export const OrderNowPage: React.FC<OrderNowPageProps> = ({
  items,
  onBackToStore,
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

  // Helper to fetch current quantity for any product
  const getItemQuantity = (productId: string): number => {
    const found = items.find((item) => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  // Grand total calculation across all products dynamically
  const totalAmountInr = PRODUCTS.reduce((sum, product) => {
    const qty = getItemQuantity(product.id);
    const price = product.inrPrice || Math.round(product.rawPrice * 80);
    return sum + price * qty;
  }, 0);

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
        newErrors.address = 'Delivery address is mandatory for doorstep delivery';
      } else if (formData.address.trim().length < 6) {
        newErrors.address = 'Please enter your complete address (House/Flat, Street, Landmark, Area)';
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
      const firstKey = Object.keys(errors)[0] || (totalUnitsSelected === 0 ? 'menu-items' : 'fullName');
      const el = document.getElementById(firstKey);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    const orderItems: OrderItemSummary[] = PRODUCTS.filter((p) => getItemQuantity(p.id) > 0).map((prod) => {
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
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#63391F] pb-32 font-sans selection:bg-[#D8B18A]/40 selection:text-[#63391F]">
      {/* 1. PREMIUM DARK HEADER */}
      <header className="w-full bg-[#1F140E] text-white border-b border-[#8B4D27]/40 shadow-xl sticky top-0 z-30">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <img src="/assets/nutripot-brand-mark.png" alt="SS NUTRIPOT" className="w-10 h-10 rounded-lg object-contain shrink-0" />
            <div>
              <h1 className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#F8F5EF] leading-tight">
                Quick Order on WhatsApp
              </h1>
              <p className="text-[10px] sm:text-xs uppercase font-sans tracking-[0.2em] text-[#D8B18A] font-semibold mt-0.5">
                SS NUTRIPOT · PURE &amp; WHOLESOME
              </p>
            </div>
          </div>

          <button
            onClick={onBackToStore}
            aria-label="Close Quick Order"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F5EF] flex items-center justify-center transition-colors cursor-pointer border border-white/15"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
        {/* WhatsApp Sent Feedback Notice Banner */}
        {showWhatsAppSentBanner && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 shadow-md flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 text-xs sm:text-sm">
              <h3 className="font-serif font-bold text-base text-emerald-950">
                WhatsApp Chat Opened!
              </h3>
              <p className="text-emerald-800 mt-0.5 leading-relaxed">
                Your pre-filled order summary has been loaded for{' '}
                <span className="font-bold underline">{BUSINESS_DISPLAY_PHONE}</span>.
                Please tap <strong>&ldquo;Send&rdquo;</strong> inside WhatsApp to submit your order to the restaurant.
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <button
                  onClick={handleOrderOnWhatsApp}
                  className="px-3.5 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  Re-open WhatsApp
                </button>
                <button
                  onClick={onBackToStore}
                  className="px-3.5 py-1.5 rounded-full border border-emerald-600 text-emerald-900 text-xs font-semibold hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  Return to Store
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. DELIVERY OPTIONS */}
        <section className="bg-white rounded-3xl border border-[#D8B18A]/35 p-5 sm:p-6 shadow-sm">
          <span className="text-[11px] uppercase tracking-wider font-bold text-[#8B4D27] block mb-3">
            Select Order Option
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div
              onClick={() => setDeliveryType('delivery')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3.5 ${
                deliveryType === 'delivery'
                  ? 'border-[#8B4D27] bg-[#F8F5EF] shadow-md shadow-[#8B4D27]/10'
                  : 'border-[#D8B18A]/30 hover:border-[#8B4D27]/50 bg-white'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  deliveryType === 'delivery'
                    ? 'bg-[#8B4D27] text-white'
                    : 'bg-[#F8F5EF] text-[#8B4D27]'
                }`}
              >
                <Truck className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-[#63391F]">
                    Doorstep Delivery
                  </h4>
                  {deliveryType === 'delivery' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8B4D27]" />
                  )}
                </div>
                <p className="text-[11px] text-[#63391F]/70 mt-0.5">
                  Delivered fresh to your home address
                </p>
              </div>
            </div>

            <div
              onClick={() => setDeliveryType('takeaway')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3.5 ${
                deliveryType === 'takeaway'
                  ? 'border-[#8B4D27] bg-[#F8F5EF] shadow-md shadow-[#8B4D27]/10'
                  : 'border-[#D8B18A]/30 hover:border-[#8B4D27]/50 bg-white'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  deliveryType === 'takeaway'
                    ? 'bg-[#8B4D27] text-white'
                    : 'bg-[#F8F5EF] text-[#8B4D27]'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-[#63391F]">
                    Takeaway / Counter Pickup
                  </h4>
                  {deliveryType === 'takeaway' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8B4D27]" />
                  )}
                </div>
                <p className="text-[11px] text-[#63391F]/70 mt-0.5">
                  Collect from our farm store counter
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ORDER SUMMARY: ALL ITEMS AVAILABLE FROM MENU */}
        <section id="menu-items" className="bg-white rounded-3xl border border-[#D8B18A]/35 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#D8B18A]/25">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#63391F]">
                Order Summary
              </h3>
              <p className="text-[11px] text-[#8B4D27]">
                Every item available in our fresh harvest menu
              </p>
            </div>

            <span className="text-xs font-bold text-[#8B4D27] bg-[#F8F5EF] px-3 py-1.5 rounded-full border border-[#D8B18A]/40">
              {totalUnitsSelected} {totalUnitsSelected === 1 ? 'unit' : 'units'} selected
            </span>
          </div>

          {errors.items && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.items}</span>
            </div>
          )}

          {/* DYNAMIC LIST OF ALL PRODUCTS */}
          <div className="space-y-3.5">
            {PRODUCTS.map((prod) => {
              const qty = getItemQuantity(prod.id);
              const inrPrice = prod.inrPrice || Math.round(prod.rawPrice * 80);
              const subtotal = inrPrice * qty;
              const isSelected = qty > 0;

              return (
                <div
                  key={prod.id}
                  className={`flex gap-3.5 p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 items-center justify-between ${
                    isSelected
                      ? 'bg-[#F8F5EF] border-[#8B4D27]/40 shadow-xs'
                      : 'bg-white border-[#D8B18A]/30 hover:border-[#D8B18A]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="relative shrink-0">
                      <img
                        src={prod.image}
                        alt={prod.alt}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-[#D8B18A]/40"
                      />
                      {isSelected && (
                        <div className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#8B4D27] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif font-bold text-sm text-[#63391F] truncate">
                        {prod.title}
                      </h4>
                      <p className="text-[11px] font-semibold text-[#8B4D27] mt-0.5">
                        ₹{inrPrice} <span className="font-normal text-[#63391F]/70">/ {prod.unit}</span>
                      </p>
                      <p className="text-[10px] text-[#B47A4D] font-medium truncate mt-0.5 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-[#B47A4D] shrink-0" />
                        <span>{prod.benefits[0] || prod.nutrition.keyHighlight}</span>
                      </p>
                    </div>
                  </div>

                  {/* Quantity Stepper & Subtotal */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0 pl-2">
                    <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-full border border-[#D8B18A]/60 shadow-xs">
                      <button
                        onClick={() => onUpdateQuantity(prod.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Decrease ${prod.title}`}
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                          qty === 0
                            ? 'text-gray-300 cursor-not-allowed'
                            : 'text-[#63391F] hover:bg-[#8B4D27] hover:text-white cursor-pointer'
                        }`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span
                        className={`text-xs font-bold tabular-nums min-w-[20px] text-center ${
                          isSelected ? 'text-[#8B4D27]' : 'text-gray-400'
                        }`}
                      >
                        {qty}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(prod.id, 1)}
                        aria-label={`Increase ${prod.title}`}
                        className="w-6 h-6 rounded-full text-[#63391F] hover:bg-[#8B4D27] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      {isSelected ? (
                        <span className="font-serif font-bold text-sm text-[#8B4D27] tabular-nums block">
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

            {/* Subtotal & Total Line */}
            <div className="pt-4 border-t border-[#D8B18A]/25 space-y-2 text-xs text-[#63391F]">
              <div className="flex justify-between">
                <span>Selected Items ({totalUnitsSelected} units)</span>
                <span className="font-bold tabular-nums">₹{totalAmountInr}</span>
              </div>
              <div className="flex justify-between">
                <span>Order Type</span>
                <span className="font-bold text-[#8B4D27]">
                  {deliveryType === 'delivery' ? 'Doorstep Delivery' : 'Takeaway Pickup'}
                </span>
              </div>
              <div className="pt-2 border-t border-[#D8B18A]/25 flex justify-between items-baseline font-bold">
                <span className="font-serif text-base text-[#63391F]">Grand Total Amount</span>
                <span className="font-serif text-xl sm:text-2xl text-[#8B4D27] tabular-nums">
                  ₹{totalAmountInr}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CUSTOMER INFORMATION FORM */}
        <section className="bg-white rounded-3xl border border-[#D8B18A]/35 p-5 sm:p-6 shadow-sm">
          <div className="pb-3.5 mb-4 border-b border-[#D8B18A]/25">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#63391F]">
              Customer Information
            </h3>
            <span className="text-[11px] text-[#8B4D27]">
              {deliveryType === 'delivery'
                ? 'Address is required for doorstep delivery'
                : 'Takeaway pickup · Address is optional'}
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <label htmlFor="fullName" className="font-bold text-[#63391F]">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter customer full name (e.g. Ananya Rao)"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 ${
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

            <div className="space-y-1">
              <label htmlFor="mobileNumber" className="font-bold text-[#63391F]">
                Mobile Number * (10-Digit WhatsApp Number)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#8B4D27]/70">
                  +91
                </span>
                <input
                  id="mobileNumber"
                  type="tel"
                  maxLength={10}
                  placeholder="9876543210"
                  value={formData.mobileNumber}
                  onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                  className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl border text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 tabular-nums ${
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

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="address" className="font-bold text-[#63391F]">
                  Delivery Address {deliveryType === 'delivery' ? '*' : '(Optional for Takeaway)'}
                </label>
                {deliveryType === 'takeaway' && (
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                    Pickup at Farm Counter
                  </span>
                )}
              </div>
              <textarea
                id="address"
                rows={2}
                placeholder={
                  deliveryType === 'delivery'
                    ? 'Enter complete house number, street, landmark, area & PIN code...'
                    : 'Optional for takeaway...'
                }
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 ${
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

            <div className="space-y-1">
              <label htmlFor="instructions" className="font-bold text-[#63391F]">
                Special Instructions (Optional)
              </label>
              <input
                id="instructions"
                type="text"
                placeholder="e.g. Call before arrival, preferred delivery time..."
                value={formData.instructions}
                onChange={(e) => handleInputChange('instructions', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8B18A]/70 text-sm text-[#63391F] placeholder-[#8B4D27]/40 focus:outline-none focus:ring-2 focus:ring-[#8B4D27] bg-[#FCFAF6]"
              />
            </div>
          </div>
        </section>

        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30 text-xs text-[#8B4D27]">
          <Clock className="w-4 h-4 shrink-0" />
          <span>Orders submitted on WhatsApp are prepared immediately with today&apos;s fresh morning harvest.</span>
        </div>
      </main>

      {/* 5. FIXED STICKY ACTION BAR AT BOTTOM */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#D8B18A]/35 shadow-[0_-8px_25px_rgba(99,57,31,0.1)] p-3.5 sm:p-4 z-40">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <span className="text-xs uppercase tracking-wider font-bold text-[#63391F]/75">
              Total Amount:
            </span>
            <span className="font-serif text-2xl font-bold text-[#8B4D27] tabular-nums">
              ₹{totalAmountInr}
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={`tel:${BUSINESS_DISPLAY_PHONE.replace(/\s+/g, '')}`}
              className="flex-1 sm:flex-initial py-3 px-4 rounded-xl border border-[#D8B18A] bg-[#F8F5EF] hover:bg-white text-[#63391F] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#8B4D27]" />
              <span>Call Restaurant</span>
            </a>

            <button
              onClick={handleOrderOnWhatsApp}
              className="flex-1 sm:flex-initial py-3 px-5 sm:px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-600/35 transition-all cursor-pointer whitespace-nowrap active:scale-95"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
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
      </div>
    </div>
  );
};
