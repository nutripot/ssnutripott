import React from 'react';
import { motion, AnimatePresence, type Transition } from 'motion/react';
import { Product } from '../types';
import { Sparkles } from 'lucide-react';

const DEFAULT_TRANSITION: Transition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
  delay: 0,
};

interface OrbitCarouselProps {
  products: Product[];
  activeIndex: number;
  onSelectProduct: (index: number) => void;
  direction: number;
  transitionKey?: string;
  transition?: Transition;
}

export const OrbitCarousel: React.FC<OrbitCarouselProps> = ({
  products,
  activeIndex,
  onSelectProduct,
  transitionKey,
  transition = DEFAULT_TRANSITION,
}) => {
  const activeProduct = products[activeIndex];
  const activeKey = transitionKey ?? activeProduct.id;

  const imageVariants = {
    initial: { scale: 0.85, opacity: 0, zIndex: 10 },
    animate: { scale: 1, opacity: 1, zIndex: 10, transition },
    exit: { scale: 0.92, opacity: 0, zIndex: 0, transition },
  };

  const badgeVariants = {
    initial: { opacity: 0, scale: 0.85 },
    animate: { opacity: 1, scale: 1, transition },
    exit: { opacity: 0, scale: 0.9, transition },
  };

  // Orbit Geometry configuration:
  // Center is approximately (230, 300) in a 600x600 coordinate space
  // Radius R = 265
  const cx = 230;
  const cy = 300;
  const radius = 265;

  // Angles in radians for the 3 slots on the right semicircular arc:
  // Top: -52 deg, Middle: 0 deg, Bottom: +52 deg
  const angles = [-0.92, 0, 0.92];

  // Calculate coordinates for orbit slots
  const getSlotCoord = (slotIndex: number) => {
    const angle = angles[slotIndex];
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  };

  return (
    <div className="relative w-full h-[clamp(270px,90vw,380px)] sm:h-[540px] lg:h-[620px] flex items-center justify-center overflow-visible select-none">
      {/* Outer Soft Cream Circular Background behind the main food image */}
      <div className="absolute w-[min(75vw,340px)] sm:w-[420px] lg:w-[480px] h-[min(75vw,340px)] sm:h-[420px] lg:h-[480px] -translate-x-4 sm:-translate-x-10 pointer-events-none">
        <motion.div
          key={`backdrop-${activeKey}`}
          initial={{ opacity: 0.65, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          className="relative w-full h-full rounded-full bg-gradient-to-tr from-[#EFE6D8]/80 via-[#F8F5EF] to-[#F1E9DD] shadow-[inset_0_2px_12px_rgba(216,177,138,0.35)]"
        >
          {/* Subtle decorative concentric rings */}
          <div className="absolute inset-4 rounded-full border border-[#D8B18A]/25" />
          <div className="absolute inset-10 rounded-full border border-dashed border-[#D8B18A]/20" />
        </motion.div>
      </div>

      {/* Subtle Floating Organic Leaves and Food Particles */}
      {/* Floating Leaf 1 (Top Left) */}
      <div className="absolute -top-4 left-6 sm:left-12 z-20 animate-float-slow pointer-events-none">
        <motion.svg
          key={`leaf1-${activeKey}`}
          initial={{ opacity: 0.35, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#3A6332]/70 drop-shadow-md"
        >
          <path
            d="M12 2C6.5 2 2 6.5 2 12C2 17.5 7 22 12 22C17 22 22 16 22 10C22 4.5 17.5 2 12 2ZM12 20C8 20 4 16 4 12C4 8 8 4 12 4C15 4 19 7 19 11C19 15 15 20 12 20Z"
            fill="currentColor"
            opacity="0.2"
          />
          <path
            d="M20.2 3.8C16.3 3.8 13.1 7 13.1 10.9C13.1 13 14 14.9 15.4 16.3C16.8 17.7 18.7 18.6 20.8 18.6C20.8 14.7 17.6 11.5 13.7 11.5"
            stroke="#547E4B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M17 7.5C14.5 9 10 14 8 18"
            stroke="#7BA36F"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>

      {/* Floating Particle 2 - Golden Millet Seed / Speck (Bottom Left) */}
      <div className="absolute bottom-10 left-10 sm:left-20 z-20 animate-float-reverse pointer-events-none">
        <motion.div
          key={`particle2-${activeKey}`}
          initial={{ opacity: 0.35, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#B47A4D] to-[#D8B18A] shadow-md opacity-80"
        />
      </div>

      {/* Floating Particle 3 - Dewdrop/Glow (Top Right) */}
      <div className="absolute top-10 right-28 z-20 animate-pulse-subtle pointer-events-none">
        <motion.div
          key={`particle3-${activeKey}`}
          initial={{ opacity: 0.35, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          className="w-2.5 h-2.5 rounded-full bg-[#8B4D27]/40 blur-[0.5px]"
        />
      </div>

      {/* Floating Leaf 4 - Botanical Accent (Bottom Right) */}
      <div className="absolute -bottom-2 right-12 z-20 animate-float-slow pointer-events-none">
        <motion.svg
          key={`leaf4-${activeKey}`}
          initial={{ opacity: 0.35, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#8B4D27]/50 drop-shadow-sm"
        >
          <path
            d="M2 22C4 16 8 12 14 10C20 8 22 2 22 2C22 2 16 4 10 10C4 16 2 22 2 22Z"
            fill="#D8B18A"
            fillOpacity="0.4"
            stroke="#B47A4D"
            strokeWidth="1.5"
          />
        </motion.svg>
      </div>

      {/* SVG Container for the Semicircular Dotted Orbit and Geometry */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      >
        <defs>
          <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D8B18A" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D8B18A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* The Dotted Curved Semicircular Orbit Line */}
        {/* Arc from angle -66 deg to +66 deg with radius 265 and center (cx, cy) */}
        <path
          d="M 337.8 58.2 A 265 265 0 0 1 337.8 541.8"
          stroke="#D8B18A"
          strokeWidth="2.5"
          strokeDasharray="6 10"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* Subtle secondary guide arc */}
        <path
          d="M 345 90 A 240 240 0 0 1 345 510"
          stroke="#D8B18A"
          strokeWidth="1"
          strokeDasharray="2 12"
          fill="none"
          opacity="0.4"
        />
      </svg>

      {/* MAIN DISPLAY POSITION: One Large Active Food Product Image */}
      <div className="relative z-10 w-[min(66vw,270px)] sm:w-[340px] md:w-[380px] lg:w-[420px] aspect-square flex items-center justify-center -translate-x-4 sm:-translate-x-10">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeKey}
            variants={imageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 w-full h-full flex items-center justify-center group"
          >
            {/* Soft Ambient Depth Shadow under the plate */}
            <div className="absolute w-[82%] h-[82%] rounded-full bg-[#63391F]/20 blur-2xl transform translate-y-6 pointer-events-none" />

            {/* Circular Framed Food Photograph */}
            <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden p-2 bg-gradient-to-br from-white via-[#FAF6F0] to-[#E9DCcb] shadow-[0_20px_45px_-12px_rgba(99,57,31,0.35)] border-2 border-[#D8B18A]/50 transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={activeProduct.image}
                alt={activeProduct.alt}
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full select-none transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Ultra subtle glossy sheen reflection */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-white/30 pointer-events-none" />
            </div>

            {/* Quality Seal Badge floating gently */}
            <motion.div
              variants={badgeVariants}
              className="absolute -bottom-2 -left-1 sm:-left-2 bg-white/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-full border border-[#D8B18A]/40 shadow-lg shadow-[#63391F]/10 flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-[#63391F] pointer-events-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B47A4D]" />
              <span>100% Farm Natural</span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* THREE CIRCULAR FOOD PRODUCT THUMBNAILS TRAVELING ALONG THE ORBIT */}
      <div className="absolute inset-0 pointer-events-none">
        {[-1, 0, 1].map((offset, slotIdx) => {
          const productIndex = (activeIndex + offset + products.length) % products.length;
          const product = products[productIndex];
          const isActive = offset === 0;
          const slot = getSlotCoord(slotIdx);

          // Convert slot (x, y) in 600x600 space to percentage
          const leftPercent = (slot.x / 600) * 100;
          const topPercent = (slot.y / 600) * 100;

          return (
            <motion.div
              key={`${product.id}-${slotIdx}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer z-30"
              animate={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                scale: isActive ? 1.15 : 0.95,
              }}
              transition={{
                type: 'spring',
                stiffness: 110,
                damping: 17,
                mass: 0.8,
              }}
              onClick={() => onSelectProduct(productIndex)}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.92 }}
            >
              {/* Circular Thumbnail Container */}
              <div
                className={`relative w-10 h-10 min-[400px]:w-12 min-[400px]:h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full p-1 transition-all duration-300 shadow-md ${
                  isActive
                    ? 'ring-3 ring-[#8B4D27] ring-offset-2 ring-offset-[#F8F5EF] shadow-xl shadow-[#8B4D27]/30 bg-white'
                    : 'bg-white/90 hover:bg-white border-2 border-[#D8B18A]/60 hover:border-[#8B4D27] opacity-85 hover:opacity-100 hover:shadow-lg'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full select-none"
                />

                {/* Index Number Badge */}
                <span
                  className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold font-sans tabular-nums transition-colors ${
                    isActive
                      ? 'bg-[#8B4D27] text-white shadow-sm'
                      : 'bg-[#F8F5EF] text-[#63391F] border border-[#D8B18A]'
                  }`}
                >
                  {product.number}
                </span>

                {/* Active Indicator Pulse Ring */}
                {isActive && (
                  <span className="absolute inset-0 rounded-full border border-[#8B4D27] animate-ping opacity-30 pointer-events-none" />
                )}
              </div>

              {/* Tooltip on hover / active label */}
              <div
                className={`hidden lg:block absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all duration-200 pointer-events-none ${
                  isActive
                    ? 'bg-[#63391F] text-[#F8F5EF] shadow-md opacity-100 translate-x-0'
                    : 'bg-white/90 text-[#8B4D27] border border-[#D8B18A]/40 opacity-0 group-hover:opacity-100 -translate-x-1'
                }`}
              >
                {product.title}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
