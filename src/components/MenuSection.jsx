import React from 'react';
import { Utensils } from 'lucide-react';
import FoodCard from './FoodCard';

export default function MenuSection({
  items,
  cartMap,
  onAddToCart,
  onDecrementCart,
  onClearFilters,
  activeCategory,
}) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#1B4332]/10 py-14 px-6 text-center shadow-2xs">
        <div className="w-14 h-14 rounded-2xl bg-[#FAF8F3] border border-[#1B4332]/10 flex items-center justify-center mx-auto mb-4">
          <Utensils className="w-6 h-6 text-[#D96B27]" />
        </div>
        <h3
          className="text-xl font-semibold text-[#143124]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          No matching dishes found
        </h3>
        <p className="text-sm text-[#5C6B61] mt-1.5 max-w-md mx-auto">
          Try clearing your search or switching between Veg, Non-Veg, and All categories to browse
          our complete Andhra menu.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-5 inline-flex items-center px-5 py-2.5 rounded-full bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#133124] transition-colors cursor-pointer"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  // When viewing a specific category, group nicely by subcategory (e.g. Veg Starters / Non-Veg Starters)
  const shouldGroup = activeCategory !== 'All';

  if (shouldGroup) {
    const subcategories = [];
    const seen = new Set();
    for (const item of items) {
      if (!seen.has(item.subcategory)) {
        seen.add(item.subcategory);
        subcategories.push(item.subcategory);
      }
    }

    return (
      <div className="space-y-10">
        {subcategories.map((sub) => {
          const groupItems = items.filter((item) => item.subcategory === sub);
          const isVegGroup = sub.startsWith('Veg');

          return (
            <div key={sub} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#1B4332]/10 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isVegGroup ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
                    }`}
                  />
                  <h3
                    className="text-lg sm:text-xl font-semibold text-[#143124]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {sub}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#5C6B61] bg-white px-2.5 py-1 rounded-full border border-[#1B4332]/10">
                  {groupItems.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
                {groupItems.map((item, idx) => (
                  <FoodCard
                    key={item.id}
                    item={item}
                    index={idx}
                    quantity={cartMap[item.id]?.quantity || 0}
                    onAdd={onAddToCart}
                    onDecrement={onDecrementCart}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
      {items.map((item, idx) => (
        <FoodCard
          key={item.id}
          item={item}
          index={idx}
          quantity={cartMap[item.id]?.quantity || 0}
          onAdd={onAddToCart}
          onDecrement={onDecrementCart}
        />
      ))}
    </div>
  );
}
