import React, { useState } from 'react';
import { Leaf, Mail, Check, ArrowRight, ShieldCheck, Phone, MapPin, Clock, ArrowUp } from 'lucide-react';
import { BUSINESS_DISPLAY_PHONE, BUSINESS_WHATSAPP_NUMBER } from '../config/whatsapp';
import { RevealSpan } from './AnimatedSpan';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterSubscribed(false);
      setNewsletterEmail('');
    }, 3500);
  };

  return (
    <footer className="w-full bg-[#1F140E] text-[#F8F5EF] pt-10 sm:pt-14 pb-7 border-t border-[#8B4D27]/30 relative z-10">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Top Tier: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 pb-7 border-b border-[#8B4D27]/40">
          {/* Brand Mission */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-center space-y-3.5 ">
            <div className="flex flex-wrap items-center gap-4"><img src="/assets/nutripot-primary-logo.png" alt="SS NUTRIPOT" className="w-[148px] sm:w-[168px] h-auto shrink-0 rounded-lg object-contain" /><div className="flex flex-col min-w-0">
                <RevealSpan variant="slide-x" delay={0.08} className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#D8B18A] font-semibold">
                  Pure &amp; Wholesome Farm Nutrition
                </RevealSpan>
              </div>
            </div>

            <p className="text-xs text-[#D8B18A]/85 leading-relaxed max-w-lg">
              Cultivating vibrant daily health through farm-fresh pasture-raised eggs, heritage stone-ground ragi java, living sprouted pulses, wholesome oats bowls, and clean artisanal breakfasts.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-[#D8B18A]">
              <ShieldCheck className="w-4 h-4 text-[#B47A4D] shrink-0" />
              <RevealSpan variant="slide-x" delay={0.14}>100% Certified Organic · Chemical-Free Guarantee</RevealSpan>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-3 ">
            <div>
              <RevealSpan variant="blur" className="text-[10px] uppercase tracking-widest font-bold text-[#D8B18A]">
                The Nutripot Harvest Club
              </RevealSpan>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                Receive Fresh Morning Dispatches &amp; Recipes
              </h3>
              <p className="text-xs text-[#D8B18A]/80 mt-1">
                Subscribe for daily batch harvest alerts, seasonal specials, and traditional healthy recipes.
              </p>
            </div>

            {newsletterSubscribed ? (
              <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Welcome to the Harvest Club! We&apos;ve sent your confirmation.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#D8B18A]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#1F140E] border border-[#8B4D27]/60 text-xs text-white placeholder-[#D8B18A]/50 focus:outline-none focus:border-[#D8B18A]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#8B4D27] hover:bg-[#B47A4D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Tier: Clean Structured 4-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 py-7 border-b border-[#8B4D27]/30 text-xs items-stretch">
          {/* Column 1: Fresh Harvest Staples */}
          <div className="group/footer-card min-w-0 rounded-2xl border border-[#8B4D27]/35 bg-[#2E1E15] p-4 sm:p-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D8B18A]/55 hover:bg-[#35261B] hover:shadow-[0_12px_28px_rgba(0,0,0,0.3),0_0_16px_rgba(180,122,77,0.12)] focus-within:border-[#D8B18A]/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <h4 className="font-serif font-bold text-sm text-[#D8B18A] uppercase tracking-wider mb-4 pb-3 border-b border-[#8B4D27]/35 relative transition-colors duration-300 group-hover/footer-card:text-[#F8F5EF] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#D8B18A] after:shadow-[0_0_8px_rgba(216,177,138,0.85)] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 group-hover/footer-card:after:scale-x-100 group-focus-within/footer-card:after:scale-x-100 motion-reduce:after:transition-none">
              Harvest Menu
            </h4>
            <ul className="space-y-2.5 text-[#F8F5EF]/85 leading-relaxed">
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Farm Fresh Eggs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Traditional Ragi Java
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Fresh Green Sprouts
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Nutritious Oats Bowl
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Farm Bread Omlet
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Traditional Ragi Idly
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Loaded Banana Nut Toast
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Navigation */}
          <div className="group/footer-card min-w-0 rounded-2xl border border-[#8B4D27]/35 bg-[#2E1E15] p-4 sm:p-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D8B18A]/55 hover:bg-[#35261B] hover:shadow-[0_12px_28px_rgba(0,0,0,0.3),0_0_16px_rgba(180,122,77,0.12)] focus-within:border-[#D8B18A]/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <h4 className="font-serif font-bold text-sm text-[#D8B18A] uppercase tracking-wider mb-4 pb-3 border-b border-[#8B4D27]/35 relative transition-colors duration-300 group-hover/footer-card:text-[#F8F5EF] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#D8B18A] after:shadow-[0_0_8px_rgba(216,177,138,0.85)] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 group-hover/footer-card:after:scale-x-100 group-focus-within/footer-card:after:scale-x-100 motion-reduce:after:transition-none">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[#F8F5EF]/85 leading-relaxed">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Home (Orbit Showcase)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Products &amp; Pricing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer text-left">
                  About Our Farms
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ordernow')} className="hover:text-[#25D366] font-semibold transition-colors cursor-pointer text-left flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                  Order on WhatsApp
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToTop}
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5 text-[#D8B18A] font-medium group"
                >
                  <ArrowUp className="w-3.5 h-3.5 text-[#D8B18A] group-hover:-translate-y-0.5 transition-transform" />
                  <span>Back to Top</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quality Standards */}
          <div className="group/footer-card min-w-0 rounded-2xl border border-[#8B4D27]/35 bg-[#2E1E15] p-4 sm:p-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D8B18A]/55 hover:bg-[#35261B] hover:shadow-[0_12px_28px_rgba(0,0,0,0.3),0_0_16px_rgba(180,122,77,0.12)] focus-within:border-[#D8B18A]/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <h4 className="font-serif font-bold text-sm text-[#D8B18A] uppercase tracking-wider mb-4 pb-3 border-b border-[#8B4D27]/35 relative transition-colors duration-300 group-hover/footer-card:text-[#F8F5EF] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#D8B18A] after:shadow-[0_0_8px_rgba(216,177,138,0.85)] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 group-hover/footer-card:after:scale-x-100 group-focus-within/footer-card:after:scale-x-100 motion-reduce:after:transition-none">
              Our Standards
            </h4>
            <ul className="space-y-2.5 text-[#F8F5EF]/85 leading-relaxed">
              <li className="flex items-center gap-1.5">
                <span className="text-[#D8B18A]">✓</span>
                <span>Daily Morning Dispatch</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#D8B18A]">✓</span>
                <span>Zero Chemical Pesticides</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#D8B18A]">✓</span>
                <span>100% Free-Range Poultry</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#D8B18A]">✓</span>
                <span>Stone-Ground Millets</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-[#D8B18A]">✓</span>
                <span>Eco-Friendly Packaging</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & WhatsApp */}
          <div className="group/footer-card min-w-0 rounded-2xl border border-[#8B4D27]/35 bg-[#2E1E15] p-4 sm:p-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D8B18A]/55 hover:bg-[#35261B] hover:shadow-[0_12px_28px_rgba(0,0,0,0.3),0_0_16px_rgba(180,122,77,0.12)] focus-within:border-[#D8B18A]/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <h4 className="font-serif font-bold text-sm text-[#D8B18A] uppercase tracking-wider mb-4 pb-3 border-b border-[#8B4D27]/35 relative transition-colors duration-300 group-hover/footer-card:text-[#F8F5EF] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#D8B18A] after:shadow-[0_0_8px_rgba(216,177,138,0.85)] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 group-hover/footer-card:after:scale-x-100 group-focus-within/footer-card:after:scale-x-100 motion-reduce:after:transition-none">
              Direct Contact
            </h4>
            <div className="space-y-3.5 text-[#F8F5EF]/85 leading-relaxed">
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello SS NUTRIPOT, I would like to place an order.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all cursor-pointer font-bold text-xs"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="fill-current">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp: {BUSINESS_DISPLAY_PHONE}</span>
              </a>

              <div>
                <span className="text-[10px] uppercase text-[#D8B18A] block font-semibold">Phone Helpline:</span>
                <a
                  href={`tel:${BUSINESS_DISPLAY_PHONE.replace(/\s+/g, '')}`}
                  className="hover:text-white font-medium text-xs transition-colors"
                >
                  {BUSINESS_DISPLAY_PHONE}
                </a>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#D8B18A] block font-semibold">Email:</span>
                <a href="mailto:care@ssnutripot.com" className="hover:text-white transition-colors break-words">
                  care@ssnutripot.com
                </a>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#D8B18A] block font-semibold">Store Address:</span>
                <p className="text-[11px] text-[#D8B18A]/80 leading-relaxed">
                  Main Road, Ramesampeta
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Copyright, Integrity & Back to Top */}
        <div className="pt-6 flex flex-wrap items-center justify-between text-[11px] text-[#D8B18A]/70 gap-4">
          <p>© 2026 SS NUTRIPOT. All rights reserved. Pure &amp; Wholesome.</p>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5">
            <span className="hover:text-[#F8F5EF] cursor-pointer span-underline">Privacy Policy</span>
            <span>·</span>
            <span className="hover:text-[#F8F5EF] cursor-pointer span-underline">Terms of Service</span>
            <span>·</span>
            <span className="hover:text-[#F8F5EF] cursor-pointer span-underline">FSSAI Lic. #13624014000189</span>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E1E15] hover:bg-[#8B4D27] border border-[#8B4D27]/60 text-[#F8F5EF] hover:text-white transition-all text-xs font-semibold cursor-pointer group shadow-sm active:scale-95"
            aria-label="Back to top of page"
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D8B18A] group-hover:text-white transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
