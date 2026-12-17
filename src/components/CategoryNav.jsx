import React from 'react';
import { CATEGORIES } from '../data/menuData';

export default function CategoryNav({
  activeCategory,
  onSelectCategory,
  categoryCounts,
}) {
  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex items-end justify-between mb-3 px-0.5">
        <div>
          <h2
            className="text-xl sm:text-3xl font-semibold text-[#143124]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Our Menu
          </h2>
          <p className="text-xs sm:text-sm text-[#5C6B61] mt-0.5">
            Swipe or tap a category to explore Andhra dishes
          </p>
        </div>
        <span className="text-[11px] sm:text-xs font-semibold text-[#1B4332] bg-[#1B4332]/8 px-2.5 sm:px-3 py-1 rounded-full shrink-0">
          Under ₹320
        </span>
      </div>

      {/* Horizontal scrolling category cards on mobile (~2.3 cards visible), 5-column clean grid on desktop */}
      <div
        className="flex lg:grid lg:grid-cols-5 gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x"
        role="tablist"
        aria-label="Menu Categories"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          const count = categoryCounts[category.id] ?? 0;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={`snap-start shrink-0 w-[148px] sm:w-[185px] lg:w-auto flex items-center gap-2.5 sm:gap-3 p-2 sm:p-2.5 rounded-2xl border text-left transition-all duration-200 active:scale-[0.96] cursor-pointer ${
                isActive
                  ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-md shadow-[#1B4332]/15'
                  : 'bg-white border-[#1B4332]/10 text-[#1A241E] hover:border-[#1B4332]/30 hover:bg-[#FAF8F3]'
              }`}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0 border border-black/5 bg-[#F2EDE2]">
                <img
                  src={category.image}
                  alt={category.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-xs sm:text-sm font-semibold truncate">{category.label}</p>
                  <span
                    className={`text-[10px] sm:text-[11px] font-semibold px-1.5 py-0.5 rounded-md shrink-0 ${
                      isActive
                        ? 'bg-white/15 text-[#F4A261]'
                        : 'bg-[#FAF8F3] text-[#5C6B61]'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <p
                  className={`text-[10px] sm:text-[11px] truncate mt-0.5 ${
                    isActive ? 'text-white/75' : 'text-[#5C6B61]'
                  }`}
                >
                  {category.subtitle}
                </p>
                <p
                  className={`text-[10px] sm:text-[11px] font-semibold mt-0.5 ${
                    isActive ? 'text-[#F4A261]' : 'text-[#D96B27]'
                  }`}
                >
                  {category.priceRange}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
