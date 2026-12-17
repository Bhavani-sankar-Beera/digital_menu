import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, ChevronDown, Check, X, ShoppingBag } from 'lucide-react';
import { TABLE_OPTIONS, getTableItemCount } from '../utils/tableStorage';

export default function TableSelector({
  activeTable,
  onChangeTable,
  tableCarts,
  tableOrders,
  compact = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const activeCount = getTableItemCount(tableCarts, activeTable);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (table) => {
    onChangeTable(table);
    setIsOpen(false);
  };

  const mobileSheet =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div className="sm:hidden fixed inset-0 z-50 flex items-end">
            <div
              className="fixed inset-0 bg-[#133124]/50 backdrop-blur-xs animate-backdrop-in"
              onClick={() => setIsOpen(false)}
            />
            <div
              role="listbox"
              aria-label="Select dining table"
              className="relative z-10 w-full bg-[#FAF8F3] rounded-t-3xl border-t border-[#1B4332]/10 shadow-2xl p-4 pb-7 max-h-[85dvh] overflow-y-auto animate-mobile-sheet"
            >
              <div className="flex justify-center pb-3">
                <span className="w-10 h-1 rounded-full bg-[#1B4332]/20" />
              </div>

              <div className="flex items-center justify-between mb-4 px-1">
                <div>
                  <h3
                    className="text-lg font-semibold text-[#143124]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Select Your Table
                  </h3>
                  <p className="text-xs text-[#5C6B61]">
                    Each table saves its own tray &amp; orders locally
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close table selector"
                  className="p-2 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TABLE_OPTIONS.map((table) => {
                  const count = getTableItemCount(tableCarts, table);
                  const orderCount = (tableOrders?.[table] || []).length;
                  const isSelected = table === activeTable;

                  return (
                    <button
                      key={table}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(table)}
                      className={`relative flex flex-col items-start justify-between p-3.5 rounded-2xl border text-left transition-all active:scale-95 ${
                        isSelected
                          ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-md shadow-[#1B4332]/20'
                          : 'bg-white border-[#1B4332]/12 text-[#1A241E]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1.5">
                        <MapPin
                          className={`w-3.5 h-3.5 ${
                            isSelected ? 'text-[#F4A261]' : 'text-[#D96B27]'
                          }`}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#F4A261]" />}
                      </div>

                      <span className="text-xs font-bold leading-tight">{table}</span>

                      <span
                        className={`mt-1 inline-flex items-center gap-1 text-[10px] font-semibold ${
                          count > 0 || orderCount > 0
                            ? isSelected
                              ? 'text-[#F4A261]'
                              : 'text-[#D96B27]'
                            : isSelected
                              ? 'text-white/65'
                              : 'text-[#7B8A80]'
                        }`}
                      >
                        {count > 0 ? (
                          <>
                            <ShoppingBag className="w-2.5 h-2.5" />
                            {count} in tray
                          </>
                        ) : orderCount > 0 ? (
                          `${orderCount} saved ${orderCount === 1 ? 'order' : 'orders'}`
                        ) : (
                          'Available'
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Selected table: ${activeTable}. Tap to switch table`}
        className={`inline-flex items-center gap-1.5 rounded-full bg-white border transition-all cursor-pointer active:scale-[0.97] shadow-2xs ${
          isOpen
            ? 'border-[#1B4332] ring-2 ring-[#1B4332]/12'
            : 'border-[#1B4332]/15 hover:border-[#1B4332]/35'
        } ${compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-1.5 text-xs'}`}
      >
        <MapPin className="w-3.5 h-3.5 text-[#D96B27] shrink-0" />
        <span className="font-semibold text-[#1B4332] whitespace-nowrap">{activeTable}</span>
        {activeCount > 0 && (
          <span className="min-w-4 h-4 px-1 rounded-full bg-[#FFF3EB] text-[#D96B27] text-[10px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#5C6B61] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#1B4332]' : ''
          }`}
        />
      </button>

      {/* Desktop/Tablet Floating Dropdown Popover */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Select dining table"
          className="hidden sm:block absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-[#1B4332]/12 shadow-xl shadow-[#133124]/12 p-1.5 z-50 animate-dropdown-in"
        >
          <div className="px-3 py-2 border-b border-[#1B4332]/8 mb-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B61]">
              Choose Dine-In Table
            </p>
          </div>
          <div className="max-h-72 overflow-y-auto space-y-0.5">
            {TABLE_OPTIONS.map((table) => {
              const count = getTableItemCount(tableCarts, table);
              const isSelected = table === activeTable;

              return (
                <button
                  key={table}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(table)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4332] text-white shadow-2xs'
                      : 'text-[#1A241E] hover:bg-[#FAF8F3]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected
                          ? 'bg-[#F4A261]'
                          : count > 0
                            ? 'bg-[#D96B27]'
                            : 'bg-[#1B4332]/20'
                      }`}
                    />
                    {table}
                  </span>

                  <span className="flex items-center gap-1.5">
                    {count > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/15 text-[#F4A261]'
                            : 'bg-[#FFF3EB] text-[#D96B27]'
                        }`}
                      >
                        {count} {count === 1 ? 'item' : 'items'}
                      </span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#F4A261]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Bottom Sheet rendered via Portal to escape Header backdrop-blur containing block */}
      {mobileSheet}
    </div>
  );
}
