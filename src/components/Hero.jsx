import React from 'react';
import { ArrowDownRight, Sparkles, Clock, IndianRupee } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export default function Hero({ totalItems }) {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#FAF8F3] via-[#FAF8F3] to-[#F4EFE4] pt-4 pb-9 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Photography Card: Shown right at top on mobile for immediate appetite appeal, right column on desktop */}
          <div className="lg:col-span-6 lg:order-2 relative">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl shadow-[#1B4332]/12 border border-white/80 bg-white p-1.5 sm:p-2.5">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src="/images/hero-andhra-feast.jpg"
                  alt="Authentic Andhra feast at Kartheya Restaurant featuring Chicken Dum Biryani, Chicken 65, and Banana Leaf Meals"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#133124]/75 via-[#133124]/15 to-transparent" />

                {/* Floating Caption Inside Photo */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#D96B27] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-1">
                      House Signature
                    </span>
                    <p
                      className="text-sm sm:text-xl font-semibold leading-snug"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Dum Biryani, Guntur Fry &amp; Leaf Thalis
                    </p>
                  </div>
                  <div className="text-right shrink-0 bg-white/95 text-[#1B4332] px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl shadow-md">
                    <p className="text-[9px] sm:text-[11px] font-medium text-[#5C6B61]">From</p>
                    <p className="text-xs sm:text-base font-bold text-[#1B4332]">₹99</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 lg:order-1 space-y-4 sm:space-y-6 animate-fade-up">
            {/* Special Offer Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#FFF3EB] border border-[#D96B27]/25 text-[#B85214] text-[11px] sm:text-sm font-semibold shadow-2xs max-w-full">
              <Sparkles className="w-3.5 h-3.5 text-[#D96B27] shrink-0" />
              <span className="truncate">{RESTAURANT_INFO.specialOfferBadge}</span>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <p className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#1B4332]/75">
                {RESTAURANT_INFO.name} • {RESTAURANT_INFO.tagline}
              </p>
              <h1
                className="text-[1.85rem] sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#143124] leading-[1.12]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {RESTAURANT_INFO.heroHeading}
              </h1>
              <p className="text-sm sm:text-lg text-[#4B5A50] max-w-xl leading-relaxed">
                {RESTAURANT_INFO.heroSubtitle} Handcrafted Telugu &amp; Andhra specialities — fiery
                starters, aromatic dum biryanis, homestyle meals, and traditional flavoured rice.
              </p>
            </div>

            {/* CTA Buttons: Equal-width 2-col on mobile, inline pills on desktop */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#1B4332] text-white text-xs sm:text-base font-semibold hover:bg-[#133124] active:scale-[0.98] transition-all shadow-md shadow-[#1B4332]/15"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="w-4 h-4 text-[#F4A261]" />
              </a>
              <a
                href="#offers"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white border border-[#1B4332]/20 text-[#1B4332] text-xs sm:text-base font-semibold hover:bg-[#F2EDE2] transition-colors"
              >
                Today&apos;s Combos
              </a>
            </div>

            {/* Quick Trust Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3.5 sm:pt-4 border-t border-[#1B4332]/10 max-w-lg">
              <div>
                <p className="text-base sm:text-xl font-bold text-[#1B4332]">{totalItems}+</p>
                <p className="text-[11px] sm:text-xs text-[#5C6B61]">Andhra Dishes</p>
              </div>
              <div>
                <p className="text-base sm:text-xl font-bold text-[#1B4332] flex items-center gap-0.5">
                  <IndianRupee className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D96B27]" />
                  <span>99–319</span>
                </p>
                <p className="text-[11px] sm:text-xs text-[#5C6B61]">All Below ₹320</p>
              </div>
              <div>
                <p className="text-base sm:text-xl font-bold text-[#1B4332] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D96B27]" />
                  <span>15m</span>
                </p>
                <p className="text-[11px] sm:text-xs text-[#5C6B61]">Fresh to Table</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
