import React from 'react';
import { MapPin, LayoutGrid, CheckCircle2 } from 'lucide-react';
import { TABLE_OPTIONS, getTableItemCount } from '../utils/tableStorage';

export default function TableBar({
  activeTable,
  onSelectTable,
  tableCarts,
  tableOrders,
  onOpenDashboard,
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#1B4332]/10 p-3 sm:p-4 shadow-2xs mb-5 sm:mb-6">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-[#FFF3EB] text-[#D96B27] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-[#143124] truncate">
              Select Dining Table
            </p>
            <p className="text-[11px] text-[#5C6B61] truncate">
              Ordering for <strong className="text-[#1B4332]">{activeTable}</strong> • Saved in
              local storage
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenDashboard}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F3] border border-[#1B4332]/15 text-[#1B4332] text-xs font-semibold hover:bg-[#F2EDE2] active:scale-95 transition-all cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#D96B27]" />
          <span>Dashboard</span>
        </button>
      </div>

      {/* Horizontal Swipeable Table Pills on Mobile, Grid/Wrap on Desktop */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 snap-x">
        {TABLE_OPTIONS.map((table) => {
          const trayCount = getTableItemCount(tableCarts, table);
          const orderCount = (tableOrders?.[table] || []).length;
          const isSelected = table === activeTable;

          return (
            <button
              key={table}
              type="button"
              onClick={() => onSelectTable(table)}
              className={`snap-start shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                isSelected
                  ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-sm'
                  : 'bg-[#FAF8F3] border-[#1B4332]/12 text-[#1A241E] hover:border-[#1B4332]/30'
              }`}
            >
              <span>{table}</span>
              {trayCount > 0 ? (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isSelected
                      ? 'bg-[#D96B27] text-white'
                      : 'bg-[#FFF3EB] text-[#D96B27]'
                  }`}
                >
                  {trayCount}
                </span>
              ) : orderCount > 0 ? (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${
                    isSelected ? 'text-[#F4A261]' : 'text-[#15803D]'
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
