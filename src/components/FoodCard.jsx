import React from 'react';
import { Plus, Minus, Star, Flame } from 'lucide-react';

export function VegIndicator({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border-[1.5px] bg-white shrink-0 ${
        isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isVeg ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
        }`}
      />
    </span>
  );
}

export default function FoodCard({ item, quantity, onAdd, onDecrement, index = 0 }) {
  const staggerDelay = `${Math.min(index, 10) * 35}ms`;

  return (
    <article
      style={{ animationDelay: staggerDelay }}
      className="animate-card-in group bg-white rounded-2xl border border-[#1B4332]/10 overflow-hidden shadow-2xs hover:shadow-lg hover:shadow-[#1B4332]/8 sm:hover:-translate-y-0.5 transition-all duration-300 flex flex-row sm:flex-col p-3 sm:p-0 gap-3 sm:gap-0 items-stretch"
    >
      {/* Desktop/Tablet Top Photography */}
      <div className="hidden sm:block relative aspect-[4/3] bg-[#F2EDE2] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {item.isPopular && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1B4332]/92 backdrop-blur-xs text-white text-[11px] font-semibold shadow-sm">
                <Star className="w-3 h-3 fill-[#F4A261] text-[#F4A261]" />
                Bestseller
              </span>
            )}
            {(item.spiceLevel === 'Spicy' || item.spiceLevel === 'Extra Spicy') && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[#B85214] text-[10px] font-semibold shadow-sm">
                <Flame className="w-3 h-3 text-[#D96B27]" />
                {item.spiceLevel}
              </span>
            )}
          </div>

          <div className="bg-white/95 p-1 rounded-md shadow-sm">
            <VegIndicator isVeg={item.isVeg} />
          </div>
        </div>

        {/* Subcategory Pill */}
        <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-xs text-white text-[10px] font-medium tracking-wide">
          {item.subcategory}
        </span>
      </div>

      {/* Left Content on Mobile / Bottom Content on Tablet+ */}
      <div className="flex-1 min-w-0 sm:p-4 flex flex-col justify-between gap-2 sm:gap-3">
        <div>
          {/* Mobile Metadata Row */}
          <div className="flex sm:hidden items-center flex-wrap gap-1.5 mb-1">
            <VegIndicator isVeg={item.isVeg} />
            {item.isPopular && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#1B4332]/10 text-[#1B4332] text-[10px] font-bold">
                <Star className="w-2.5 h-2.5 fill-[#D96B27] text-[#D96B27]" />
                Bestseller
              </span>
            )}
            {(item.spiceLevel === 'Spicy' || item.spiceLevel === 'Extra Spicy') && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#FFF3EB] text-[#B85214] text-[10px] font-semibold">
                <Flame className="w-2.5 h-2.5 text-[#D96B27]" />
                {item.spiceLevel}
              </span>
            )}
          </div>

          <h3 className="text-[15px] sm:text-base font-semibold text-[#143124] leading-snug group-hover:text-[#1B4332]">
            {item.name}
          </h3>

          <p className="text-xs sm:text-[13px] text-[#5C6B61] mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Mobile Price + Subcategory */}
        <div className="flex sm:hidden items-center gap-2 pt-1">
          <span className="text-base font-bold text-[#1B4332]">₹{item.price}</span>
          <span className="text-[10px] font-medium text-[#7B8A80] truncate">
            • {item.subcategory}
          </span>
        </div>

        {/* Desktop/Tablet Price + Add / Quantity Stepper */}
        <div className="hidden sm:flex items-center justify-between pt-2.5 border-t border-[#1B4332]/8">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#7B8A80] block">
              Price
            </span>
            <span className="text-lg font-bold text-[#1B4332]">₹{item.price}</span>
          </div>

          {quantity > 0 ? (
            <div className="inline-flex items-center gap-1 bg-[#1B4332] text-white rounded-full p-1 shadow-sm">
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-6 text-center text-xs font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => onAdd(item)}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(item)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F3] border border-[#1B4332]/20 text-[#1B4332] text-sm font-semibold hover:bg-[#1B4332] hover:text-white hover:border-[#1B4332] active:scale-[0.97] transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Right Thumbnail + Floating ADD Button (QR Menu Native Feel) */}
      <div className="sm:hidden relative w-28 shrink-0 flex flex-col items-center justify-center pb-3">
        <div className="w-28 h-24 rounded-xl overflow-hidden bg-[#F2EDE2] border border-[#1B4332]/8 shadow-2xs">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          {quantity > 0 ? (
            <div className="inline-flex items-center gap-1 bg-[#1B4332] text-white rounded-full p-0.5 shadow-md border border-white/20">
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-7 h-7 rounded-full active:bg-white/20 flex items-center justify-center"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-5 text-center text-xs font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => onAdd(item)}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-7 h-7 rounded-full active:bg-white/20 flex items-center justify-center"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(item)}
              className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white border border-[#1B4332]/25 text-[#1B4332] text-xs font-bold shadow-md active:scale-95 transition-transform"
            >
              <Plus className="w-3.5 h-3.5 text-[#D96B27]" />
              <span>ADD</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
