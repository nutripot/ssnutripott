import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Shield, Sparkles, Sprout } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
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
            className="relative w-full max-w-xl bg-white rounded-[28px] shadow-2xl border border-[#D8B18A]/40 overflow-hidden z-10 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#D8B18A]/25">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#8B4D27] text-white flex items-center justify-center">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#63391F]">
                    About SS NUTRIPOT
                  </h3>
                  <span className="text-xs text-[#B47A4D] font-medium">
                    Rooted in Purity, Nourishing Generations
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#63391F] hover:bg-[#F8F5EF] transition-colors border border-[#D8B18A]/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-sm text-[#63391F] leading-relaxed">
              <p>
                At <strong>SS NUTRIPOT</strong>, we believe real nutrition doesn&apos;t come from chemical fortifiers or lab synthesis—it starts deep within mineral-rich earth, sustainable free-range pastoral land, and age-old traditional grain rituals.
              </p>
              <p>
                From free-range hens raised on ethical grains to heritage finger millet stone-ground into silky ragi java and hydro-germinated green sprouts bursting with live enzymes, our mission is to deliver pure, unadulterated vitality straight to your kitchen table.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div className="p-3.5 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30 text-center">
                  <Shield className="w-5 h-5 text-[#8B4D27] mx-auto mb-1.5" />
                  <h5 className="font-serif font-bold text-xs text-[#63391F]">Zero Antibiotics</h5>
                  <p className="text-[11px] text-[#63391F]/70 mt-0.5">Strict residue-free testing</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30 text-center">
                  <Sparkles className="w-5 h-5 text-[#8B4D27] mx-auto mb-1.5" />
                  <h5 className="font-serif font-bold text-xs text-[#63391F]">Heritage Grains</h5>
                  <p className="text-[11px] text-[#63391F]/70 mt-0.5">Rain-fed finger millet</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8F5EF] border border-[#D8B18A]/30 text-center">
                  <Heart className="w-5 h-5 text-[#8B4D27] mx-auto mb-1.5" />
                  <h5 className="font-serif font-bold text-xs text-[#63391F]">Live Sprouts</h5>
                  <p className="text-[11px] text-[#63391F]/70 mt-0.5">Freshly germinated daily</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D8B18A]/25 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#8B4D27] text-white text-xs font-semibold hover:bg-[#63391F] transition-colors"
              >
                Close Story
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
