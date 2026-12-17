import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, SlidersHorizontal, X, Flame, ChevronDown, Check } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export default function FilterBar({
  searchQuery,
  onSearchChange,
  dietFilter,
  onDietFilterChange,
  onlyPopular,
  onTogglePopular,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
  resultCount,
}) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || 'Recommended';

  useEffect(() => {
    if (!sortOpen) return;

    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSortOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [sortOpen]);

  return (
    <div className="bg-white rounded-2xl border border-[#1B4332]/10 p-3 sm:p-4 shadow-2xs mb-5 sm:mb-7 space-y-2.5 sm:space-y-3">
      <div className="flex flex-col lg:flex-row gap-2.5 sm:gap-3 lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <Search className="w-4 h-4 text-[#5C6B61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="menu-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search dishes (e.g. Gongura, 65, Biryani)..."
            aria-label="Search food items by name"
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAF8F3] border border-[#1B4332]/12 rounded-xl focus:outline-none focus:bg-white focus:border-[#1B4332] transition-all placeholder:text-[#7B8A80]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6B61] hover:text-[#1B4332]"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Row + Custom Sort Dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Swipeable Diet + Bestseller Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full py-0.5">
            {/* Diet Pills: All / Veg / Non-Veg */}
            <div className="inline-flex shrink-0 items-center bg-[#FAF8F3] p-1 rounded-xl border border-[#1B4332]/10">
              <button
                type="button"
                onClick={() => onDietFilterChange('all')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  dietFilter === 'all'
                    ? 'bg-[#1B4332] text-white shadow-2xs'
                    : 'text-[#4B5A50] hover:text-[#1B4332]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => onDietFilterChange(dietFilter === 'veg' ? 'all' : 'veg')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  dietFilter === 'veg'
                    ? 'bg-[#15803D] text-white shadow-2xs'
                    : 'text-[#4B5A50] hover:text-[#15803D]'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-xs border flex items-center justify-center ${
                    dietFilter === 'veg' ? 'border-white bg-white' : 'border-[#15803D]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                </span>
                Veg
              </button>
              <button
                type="button"
                onClick={() => onDietFilterChange(dietFilter === 'non-veg' ? 'all' : 'non-veg')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  dietFilter === 'non-veg'
                    ? 'bg-[#B91C1C] text-white shadow-2xs'
                    : 'text-[#4B5A50] hover:text-[#B91C1C]'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-xs border flex items-center justify-center ${
                    dietFilter === 'non-veg' ? 'border-white bg-white' : 'border-[#B91C1C]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
                </span>
                Non-Veg
              </button>
            </div>

            {/* Bestseller Filter */}
            <button
              type="button"
              onClick={onTogglePopular}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                onlyPopular
                  ? 'bg-[#FFF3EB] border-[#D96B27] text-[#B85214] shadow-2xs'
                  : 'bg-[#FAF8F3] border-[#1B4332]/12 text-[#4B5A50] hover:border-[#D96B27]/40'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-[#D96B27]" />
              Bestsellers
            </button>
          </div>

          {/* Custom Animated Sort Dropdown (Outside overflow-x-auto so popover never clips) */}
          <div ref={sortRef} className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              aria-label="Sort menu items"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                sortOpen
                  ? 'bg-white border-[#1B4332] text-[#1B4332] ring-2 ring-[#1B4332]/10'
                  : 'bg-[#FAF8F3] border-[#1B4332]/12 text-[#1B4332] hover:border-[#1B4332]/30'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#D96B27]" />
              <span>{currentSortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#5C6B61] transition-transform duration-200 ${
                  sortOpen ? 'rotate-180 text-[#1B4332]' : ''
                }`}
              />
            </button>

            {/* Desktop/Tablet Popover */}
            {sortOpen && (
              <div
                role="listbox"
                aria-label="Sort options"
                className="hidden sm:block absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-[#1B4332]/12 shadow-xl shadow-[#133124]/12 p-1.5 z-40 animate-dropdown-in"
              >
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.value === sortBy;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSortChange(option.value);
                        setSortOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#1A241E] hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#F4A261]" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Mobile Bottom Sheet Sort Picker rendered via Portal */}
            {sortOpen &&
              typeof document !== 'undefined' &&
              createPortal(
                <div className="sm:hidden fixed inset-0 z-50 flex items-end">
                  <div
                    className="fixed inset-0 bg-[#133124]/45 backdrop-blur-xs animate-backdrop-in"
                    onClick={() => setSortOpen(false)}
                  />
                  <div
                    role="listbox"
                    aria-label="Sort options"
                    className="relative z-10 w-full bg-[#FAF8F3] rounded-t-3xl border-t border-[#1B4332]/10 shadow-2xl p-4 pb-7 animate-mobile-sheet"
                  >
                    <div className="flex justify-center pb-3">
                      <span className="w-10 h-1 rounded-full bg-[#1B4332]/20" />
                    </div>
                    <div className="flex items-center justify-between mb-3 px-1">
                      <h3
                        className="text-base font-semibold text-[#143124]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        Sort Dishes By
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSortOpen(false)}
                        aria-label="Close sort options"
                        className="p-2 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {SORT_OPTIONS.map((option) => {
                        const isSelected = option.value === sortBy;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              onSortChange(option.value);
                              setSortOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-sm font-semibold transition-all active:scale-[0.98] ${
                              isSelected
                                ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-sm'
                                : 'bg-white border-[#1B4332]/12 text-[#1A241E]'
                            }`}
                          >
                            <span>{option.label}</span>
                            {isSelected && <Check className="w-4 h-4 text-[#F4A261]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>,
                document.body
              )}
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] active:scale-95 transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Subtle Results Count */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#5C6B61] pt-1.5 border-t border-[#1B4332]/6">
        <span>
          Showing <strong className="text-[#1B4332]">{resultCount}</strong>{' '}
          {resultCount === 1 ? 'dish' : 'dishes'}
        </span>
        <span>Freshly prepared • Taxes extra</span>
      </div>
    </div>
  );
}
