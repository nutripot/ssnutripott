import React from 'react';
import { Phone, Clock, Sparkles, Navigation, MapPin, ExternalLink } from 'lucide-react';
import { RevealSpan, WordReveal } from './AnimatedSpan';
import { BUSINESS_DISPLAY_PHONE, BUSINESS_WHATSAPP_NUMBER } from '../config/whatsapp';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="scroll-mt-24 sm:scroll-mt-0 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D8B18A]/25 bg-gradient-to-b from-[#FCFAF6] via-white to-[#F8F5EF]">
      <div className="w-full min-w-0">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B4D27]/10 border border-[#8B4D27]/20 text-xs font-semibold text-[#8B4D27] uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <RevealSpan variant="scale">Connect &amp; Visit Us</RevealSpan>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#63391F] tracking-tight">
            <WordReveal text="Find Us & Order Direct" delay={0.08} />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#63391F]/75 leading-relaxed">
            Visit our food store on Main Road, Ramesampeta, or call and message us directly on WhatsApp for fresh morning tiffins, evening fast food, and biryani.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* Left Column: Details distributed to match right photo frame height */}
          <div className="min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[#D8B18A]/40 p-4 sm:p-5 shadow-md shadow-[#63391F]/5 flex flex-col gap-4 h-full">
            {/* 1. ADDRESS */}
            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#D8B18A]/25 bg-[#FCFAF6] p-3.5 sm:p-4">
              <div className="w-9 h-9 rounded-full bg-[#F1E8DC] flex items-center justify-center shrink-0">
                <div className="w-5.5 h-5.5 rounded-full border-2 border-[#8B4D27]/80 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8B4D27]" />
                </div>
              </div>
              <div>
                <RevealSpan variant="slide-x" delay={0.04} className="text-[11px] uppercase font-sans tracking-widest text-[#8B4D27]/80 font-bold block">
                  ADDRESS
                </RevealSpan>
                <p className="font-serif text-base sm:text-lg font-bold text-[#1F140E] mt-1">
                  Main Road, Ramesampeta
                </p>
              </div>
            </div>

            {/* 2. PHONE & WHATSAPP ROW */}
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#D8B18A]/25 bg-[#FCFAF6] p-3.5 sm:p-4">
                <div className="w-9 h-9 rounded-full bg-[#F1E8DC] flex items-center justify-center shrink-0">
                  <Phone className="w-4.5 h-4.5 text-[#B47A4D]" />
                </div>
                <div>
                  <RevealSpan variant="slide-x" delay={0.1} className="text-[11px] uppercase font-sans tracking-widest text-[#8B4D27]/80 font-bold block">
                    PHONE
                  </RevealSpan>
                  <a
                    href={`tel:+${BUSINESS_WHATSAPP_NUMBER}`}
                    className="font-serif text-sm sm:text-base font-bold text-[#1F140E] hover:text-[#8B4D27] transition-colors mt-1 block"
                  >
                    {BUSINESS_DISPLAY_PHONE}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#D8B18A]/25 bg-[#FCFAF6] p-3.5 sm:p-4">
                <div className="w-9 h-9 rounded-full bg-[#F1E8DC] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    stroke="#25D366"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <div>
                  <RevealSpan variant="slide-x" delay={0.16} className="text-[11px] uppercase font-sans tracking-widest text-[#8B4D27]/80 font-bold block">
                    WHATSAPP
                  </RevealSpan>
                  <a
                    href={`https://wa.me/${BUSINESS_WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-sm sm:text-base font-bold text-[#1F140E] hover:text-[#25D366] transition-colors mt-1 block"
                  >
                    {BUSINESS_DISPLAY_PHONE}
                  </a>
                </div>
              </div>
            </div>

            {/* 3. OPENING HOURS */}
            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#D8B18A]/25 bg-[#FCFAF6] p-3.5 sm:p-4">
              <div className="w-9 h-9 rounded-full bg-[#F1E8DC] flex items-center justify-center shrink-0">
                <Clock className="w-4.5 h-4.5 text-[#8B4D27]" />
              </div>
              <div className="space-y-1">
                <RevealSpan variant="slide-x" delay={0.22} className="text-[11px] uppercase font-sans tracking-widest text-[#8B4D27]/80 font-bold block mb-1">
                  OPENING HOURS
                </RevealSpan>
                <p className="font-serif text-sm sm:text-base font-bold text-[#1F140E]">
                  Morning Opening: 8:00 AM - 10:00 AM
                </p>
                <p className="font-serif text-sm sm:text-base font-bold text-[#1F140E]">
                  Evening Opening: 4:00 PM - 8:00 PM
                </p>
                <p className="text-xs text-[#8B4D27]/75 font-medium pt-1">
                  Open 7 days a week
                </p>
              </div>
            </div>

            {/* 4. ACTION BUTTONS ROW */}
            <div className="grid grid-cols-1 min-[480px]:grid-cols-3 items-stretch gap-3 mt-auto">
              {/* CALL NOW */}
              <a
                href={`tel:+${BUSINESS_WHATSAPP_NUMBER}`}
                className="min-h-11 py-2.5 px-2.5 rounded-xl bg-[#1F140E] hover:bg-black text-white text-[11px] font-bold tracking-wide flex justify-center items-center gap-1.5 shadow-xs transition-all cursor-pointer active:scale-95"
              >
                <Phone className="w-3.5 h-3.5 text-[#D8B18A]" />
                <span>CALL NOW</span>
              </a>

              {/* WHATSAPP US */}
              <a
                href={`https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=Hello%20SS%20NUTRIPOT,%20I%20would%20like%20to%20order.`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 py-2.5 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-[11px] font-bold tracking-wide flex justify-center items-center gap-1.5 shadow-xs transition-all cursor-pointer active:scale-95"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="fill-current"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WHATSAPP US</span>
              </a>

              {/* GET DIRECTIONS */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Main+Road,+Ramesampeta"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 py-2.5 px-2.5 rounded-xl border border-[#D8B18A]/60 bg-white/80 hover:bg-white text-[#1F140E] text-[11px] font-bold tracking-wide flex justify-center items-center gap-1.5 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <Navigation className="w-3.5 h-3.5 text-[#8B4D27]" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Location Map (Balanced Height) */}
          <div className="min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[#D8B18A]/40 p-4 sm:p-5 shadow-md shadow-[#63391F]/5 flex flex-col gap-4 h-full">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#D8B18A]/25">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#8B4D27] flex items-center justify-center text-white shadow-xs">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#1F140E] leading-tight">
                    Our Location
                  </h3>
                  <span className="text-[10px] text-[#8B4D27] font-medium block">
                    Main Road, Ramesampeta
                  </span>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Main+Road,+Ramesampeta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-[#8B4D27] hover:text-[#63391F] flex items-center gap-1 bg-[#F8F5EF] hover:bg-[#F1E8DC] px-2.5 py-1 rounded-full border border-[#D8B18A]/40 transition-colors cursor-pointer"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Embedded Responsive Interactive Map */}
            <div className="relative w-full flex-1 min-h-[280px] sm:min-h-[300px] rounded-xl sm:rounded-2xl overflow-hidden border border-[#D8B18A]/30 shadow-inner bg-[#F8F5EF]">
              <iframe
                title="SS NUTRIPOT Location Map"
                src="https://maps.google.com/maps?q=Main+Road,+Ramesampeta&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Bottom Location Indicator */}
            <div className="pt-3 border-t border-[#D8B18A]/25 flex flex-wrap items-center justify-between gap-2 text-xs text-[#63391F]/80">
              <span className="font-medium flex items-center gap-1.5 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <RevealSpan variant="up" delay={0.08}>Main Road, Ramesampeta</RevealSpan>
              </span>
              <RevealSpan variant="up" delay={0.16} className="text-[#8B4D27] font-semibold text-[10px] sm:text-[11px]">
                Morning Tiffins · Evening Fast Food &amp; Biryani
              </RevealSpan>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
