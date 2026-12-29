import React from 'react';
import { Sprout, Heart, Award, CheckCircle } from 'lucide-react';
import { RevealSpan, WordReveal } from './AnimatedSpan';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-24 sm:scroll-mt-0 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#D8B18A]/25 bg-white">
      <div className="w-full min-w-0">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <RevealSpan
            variant="blur"
            className="text-xs uppercase tracking-[0.25em] font-sans font-semibold span-shimmer"
          >
            The SS NUTRIPOT Philosophy
          </RevealSpan>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#63391F] tracking-tight">
            <WordReveal text="Pure Nutrition Born From Pure Earth" delay={0.08} />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#63391F]/80 leading-relaxed">
            We started SS NUTRIPOT with a simple realization: modern food processing has stripped our staples of their life force. We bring back whole, living nutrition in its most natural, biologically intact form.
          </p>
        </div>

        {/* 3 Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {/* Card 1: Free Range Eggs */}
          <div className="p-8 rounded-[32px] bg-[#F8F5EF]/70 border border-[#D8B18A]/35 flex flex-col justify-between hover:bg-[#F8F5EF] transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#8B4D27] text-white flex items-center justify-center mb-6 shadow-md shadow-[#8B4D27]/20">
                <Heart className="w-6 h-6" />
              </div>
              <RevealSpan variant="up" delay={0.05} className="text-[11px] uppercase tracking-wider font-semibold text-[#B47A4D]">
                Pillar 01 · Ethical Living
              </RevealSpan>
              <h3 className="font-serif text-2xl font-bold text-[#63391F] mt-1">
                Pasture-Raised Freedom
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-[#63391F]/80 leading-relaxed">
                Our free-range poultry thrive on sunlight, open pastoral fields, and wholesome vegetarian grains. No synthetic growth hormones, no routine antibiotics—just rich, wholesome farm eggs with natural golden yolks.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D8B18A]/25 flex items-center gap-2 text-xs font-semibold text-[#8B4D27]">
              <CheckCircle className="w-4 h-4" />
              <RevealSpan variant="slide-x" delay={0.08}>Certified Free-Range Pastures</RevealSpan>
            </div>
          </div>

          {/* Card 2: Ancient Grains (Ragi) */}
          <div className="p-8 rounded-[32px] bg-[#F8F5EF]/70 border border-[#D8B18A]/35 flex flex-col justify-between hover:bg-[#F8F5EF] transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#63391F] text-white flex items-center justify-center mb-6 shadow-md shadow-[#63391F]/20">
                <Award className="w-6 h-6" />
              </div>
              <RevealSpan variant="up" delay={0.12} className="text-[11px] uppercase tracking-wider font-semibold text-[#B47A4D]">
                Pillar 02 · Heritage Grains
              </RevealSpan>
              <h3 className="font-serif text-2xl font-bold text-[#63391F] mt-1">
                Stone-Ground Ragi Java
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-[#63391F]/80 leading-relaxed">
                Finger millet has fueled longevity across generations. We source indigenous heirloom grains cultivated by local regenerative farmers and stone-ground cold so the essential calcium, iron, and fiber remain unaltered.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D8B18A]/25 flex items-center gap-2 text-xs font-semibold text-[#8B4D27]">
              <CheckCircle className="w-4 h-4" />
              <RevealSpan variant="slide-x" delay={0.14}>Non-GMO Heirloom Millets</RevealSpan>
            </div>
          </div>

          {/* Card 3: Living Sprouts */}
          <div className="p-8 rounded-[32px] bg-[#F8F5EF]/70 border border-[#D8B18A]/35 flex flex-col justify-between hover:bg-[#F8F5EF] transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#3A6332] text-white flex items-center justify-center mb-6 shadow-md shadow-[#3A6332]/20">
                <Sprout className="w-6 h-6" />
              </div>
              <RevealSpan variant="up" delay={0.19} className="text-[11px] uppercase tracking-wider font-semibold text-[#B47A4D]">
                Pillar 03 · Enzymatic Life
              </RevealSpan>
              <h3 className="font-serif text-2xl font-bold text-[#63391F] mt-1">
                Hydro-Germinated Sprouts
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-[#63391F]/80 leading-relaxed">
                When whole pulses sprout, their antinutrients dissipate, and bioavailable protein and Vitamin C skyrocket. We cultivate living green moong sprouts daily in filtered oxygenated water for absolute crunch and purity.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D8B18A]/25 flex items-center gap-2 text-xs font-semibold text-[#8B4D27]">
              <CheckCircle className="w-4 h-4" />
              <RevealSpan variant="slide-x" delay={0.2}>Chemical-Free Hydro Germination</RevealSpan>
            </div>
          </div>
        </div>

        {/* Impact Numbers Grid */}
        <div className="mt-10 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 p-4 sm:p-8 rounded-3xl bg-[#F8F5EF] border border-[#D8B18A]/35 text-center">
          <div>
            <RevealSpan variant="scale" delay={0.04} className="font-serif text-3xl sm:text-4xl font-bold text-[#8B4D27] tabular-nums block span-hover hover:text-[#63391F]">
              100%
            </RevealSpan>
            <RevealSpan variant="up" delay={0.1} className="text-xs text-[#63391F] font-medium mt-1 block">
              Chemical & Residue Free
            </RevealSpan>
          </div>
          <div>
            <RevealSpan variant="scale" delay={0.12} className="font-serif text-3xl sm:text-4xl font-bold text-[#8B4D27] tabular-nums block span-hover hover:text-[#63391F]">
              &lt; 24h
            </RevealSpan>
            <RevealSpan variant="up" delay={0.18} className="text-xs text-[#63391F] font-medium mt-1 block">
              Harvest to Dispatch
            </RevealSpan>
          </div>
          <div>
            <RevealSpan variant="scale" delay={0.2} className="font-serif text-3xl sm:text-4xl font-bold text-[#8B4D27] tabular-nums block span-hover hover:text-[#63391F]">
              0g
            </RevealSpan>
            <RevealSpan variant="up" delay={0.26} className="text-xs text-[#63391F] font-medium mt-1 block">
              Artificial Additives
            </RevealSpan>
          </div>
          <div>
            <RevealSpan variant="scale" delay={0.28} className="font-serif text-3xl sm:text-4xl font-bold text-[#8B4D27] tabular-nums block span-hover hover:text-[#63391F]">
              12+
            </RevealSpan>
            <RevealSpan variant="up" delay={0.34} className="text-xs text-[#63391F] font-medium mt-1 block">
              Sustainable Heritage Farms
            </RevealSpan>
          </div>
        </div>
      </div>
    </section>
  );
};
