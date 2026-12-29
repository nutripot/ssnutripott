import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { BUSINESS_DISPLAY_PHONE } from '../config/whatsapp';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2400);
  };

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
            className="relative w-full max-w-lg bg-white rounded-[28px] shadow-2xl border border-[#D8B18A]/40 overflow-hidden z-10 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#D8B18A]/25">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#63391F]">
                  Connect with SS NUTRIPOT
                </h3>
                <span className="text-xs text-[#B47A4D] font-medium">
                  Farm Visits, Subscriptions & Inquiries
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#63391F] hover:bg-[#F8F5EF] transition-colors border border-[#D8B18A]/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#63391F]">
                  Message Received
                </h4>
                <p className="text-xs text-[#8B4D27] mt-1">
                  Our farm stewardship team will reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="py-4 space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-[#63391F]">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Ananya Rao"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8B18A]/70 text-sm text-[#63391F] focus:outline-none focus:ring-2 focus:ring-[#8B4D27]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-[#63391F]">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="ananya@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8B18A]/70 text-sm text-[#63391F] focus:outline-none focus:ring-2 focus:ring-[#8B4D27]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-[#63391F]">Inquiry Details</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Inquire about fresh daily egg delivery, ragi java bulk orders, or fresh sprouts..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8B18A]/70 text-sm text-[#63391F] focus:outline-none focus:ring-2 focus:ring-[#8B4D27]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-[#8B4D27] text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>care@ssnutripot.com</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{BUSINESS_DISPLAY_PHONE}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#8B4D27] hover:bg-[#63391F] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
