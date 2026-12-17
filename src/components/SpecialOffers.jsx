import React from 'react';
import { Sparkles, Plus, Tag, Clock } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data/menuData';

export default function SpecialOffers({ onAddCombo }) {
  return (
    <section
      id="offers"
      className="py-12 sm:py-16 bg-[#F4EFE4] border-y border-[#1B4332]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Promotional Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#1B4332] text-white p-5 sm:p-8 lg:p-10 mb-6 sm:mb-8 relative overflow-hidden shadow-lg shadow-[#1B4332]/15">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-[#F4A261] text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Today&apos;s Dine-In Specials
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Andhra Signature Combos &amp; Everyday Value
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Every single dish on our main menu is priced under ₹320. Pair your favourite dum
                biryani or banana-leaf meal with a crispy starter and save more on table combos.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-3">
              <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
                <p className="text-[11px] uppercase tracking-wider text-[#F4A261] font-semibold">
                  Table Combo Offer
                </p>
                <p className="text-lg font-bold text-white">Save up to ₹69 on Combos</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Combo / Special Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl border border-[#1B4332]/10 p-4 sm:p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF3EB] text-[#D96B27] text-xs font-bold">
                    <Tag className="w-3 h-3" />
                    {offer.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5C6B61]">
                    <Clock className="w-3 h-3 text-[#1B4332]" />
                    {offer.highlight}
                  </span>
                </div>

                <div>
                  <h3
                    className="text-lg font-semibold text-[#143124]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {offer.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C6B61] mt-1 leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#1B4332]/8">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#1B4332]">₹{offer.offerPrice}</span>
                  <span className="text-xs text-[#7B8A80] line-through">
                    ₹{offer.originalPrice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onAddCombo(offer)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D96B27] text-white text-xs sm:text-sm font-semibold hover:bg-[#BF591B] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Combo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
