import React, { useMemo, useState } from 'react';
import {
  LayoutGrid,
  Users,
  ShoppingBag,
  ReceiptText,
  IndianRupee,
  ArrowLeft,
  Trash2,
  Utensils,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { TABLE_OPTIONS, getTableItemCount } from '../utils/tableStorage';

export default function TableDashboard({
  activeTable,
  tableCarts,
  tableOrders,
  onSelectTableForMenu,
  onOpenTableTray,
  onClearTableAll,
  onClearAllDemoData,
  onBackToMenu,
}) {
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'tray' | 'ordered' | 'available'

  const tableSummaries = useMemo(() => {
    return TABLE_OPTIONS.map((table) => {
      const trayEntries = Object.values(tableCarts?.[table] || {}).filter(
        (e) => e?.item && typeof e.item.price === 'number' && e.quantity > 0
      );
      const trayCount = trayEntries.reduce((sum, e) => sum + e.quantity, 0);
      const traySubtotal = trayEntries.reduce((sum, e) => sum + e.item.price * e.quantity, 0);

      const orders = tableOrders?.[table] || [];
      const ordersTotal = orders.reduce((sum, o) => sum + (o.total || 0), 0);

      let status = 'available';
      if (trayCount > 0) status = 'tray';
      else if (orders.length > 0) status = 'ordered';

      return {
        table,
        trayEntries,
        trayCount,
        traySubtotal,
        orders,
        ordersTotal,
        totalValue: traySubtotal + ordersTotal,
        status,
      };
    });
  }, [tableCarts, tableOrders]);

  const metrics = useMemo(() => {
    let activeTables = 0;
    let totalTrayItems = 0;
    let totalSavedOrders = 0;
    let totalRevenue = 0;

    for (const t of tableSummaries) {
      if (t.status !== 'available') activeTables += 1;
      totalTrayItems += t.trayCount;
      totalSavedOrders += t.orders.length;
      totalRevenue += t.totalValue;
    }

    return {
      activeTables,
      totalTrayItems,
      totalSavedOrders,
      totalRevenue,
    };
  }, [tableSummaries]);

  const filteredTables = useMemo(() => {
    if (statusFilter === 'all') return tableSummaries;
    return tableSummaries.filter((t) => t.status === statusFilter);
  }, [tableSummaries, statusFilter]);

  const hasAnyData = metrics.activeTables > 0;

  return (
    <section className="py-6 sm:py-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 animate-fade-up">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D96B27] hover:text-[#B85214] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Digital Menu
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
              <LayoutGrid className="w-5 h-5 text-[#F4A261]" />
            </div>
            <div>
              <h1
                className="text-2xl sm:text-3xl font-semibold text-[#143124] leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Table Orders Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-[#5C6B61]">
                Live overview of all 8 tables stored in browser local storage
              </p>
            </div>
          </div>
        </div>

        {hasAnyData && (
          <button
            type="button"
            onClick={onClearAllDemoData}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FEF2F2] border border-[#B91C1C]/20 text-[#B91C1C] text-xs font-semibold hover:bg-[#FEE2E2] active:scale-95 transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset All Tables
          </button>
        )}
      </div>

      {/* KPI Metrics Grid (2x2 on mobile, 4-col on desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-[#1B4332]/10 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6B61]">
              Active Tables
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#FAF8F3] flex items-center justify-center text-[#1B4332]">
              <Users className="w-4 h-4 text-[#D96B27]" />
            </span>
          </div>
          <p className="text-2xl font-bold text-[#143124]">
            {metrics.activeTables}
            <span className="text-sm font-medium text-[#7B8A80]"> / {TABLE_OPTIONS.length}</span>
          </p>
          <p className="text-[11px] text-[#5C6B61] mt-0.5">Currently occupied</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#1B4332]/10 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6B61]">
              Tray Items
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#FFF3EB] flex items-center justify-center text-[#D96B27]">
              <ShoppingBag className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-[#143124]">{metrics.totalTrayItems}</p>
          <p className="text-[11px] text-[#5C6B61] mt-0.5">Pending selection</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#1B4332]/10 p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6B61]">
              Saved Orders
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#ECFDF5] flex items-center justify-center text-[#15803D]">
              <ReceiptText className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-[#143124]">{metrics.totalSavedOrders}</p>
          <p className="text-[11px] text-[#5C6B61] mt-0.5">Confirmed tickets</p>
        </div>

        <div className="bg-[#1B4332] rounded-2xl p-4 text-white shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
              Table Total
            </span>
            <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#F4A261]">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-bold">₹{metrics.totalRevenue}</p>
          <p className="text-[11px] text-[#F4A261] mt-0.5">Trays + saved orders</p>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
        {[
          { id: 'all', label: `All Tables (${TABLE_OPTIONS.length})` },
          {
            id: 'tray',
            label: `Active Trays (${tableSummaries.filter((t) => t.status === 'tray').length})`,
          },
          {
            id: 'ordered',
            label: `Saved Orders (${tableSummaries.filter((t) => t.status === 'ordered').length})`,
          },
          {
            id: 'available',
            label: `Available (${tableSummaries.filter((t) => t.status === 'available').length})`,
          },
        ].map((tab) => {
          const isActive = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-[#1B4332] text-white shadow-2xs'
                  : 'bg-white border border-[#1B4332]/12 text-[#4B5A50] hover:border-[#1B4332]/30'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Table Cards Grid */}
      {filteredTables.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#1B4332]/10 py-12 px-6 text-center">
          <p className="text-sm font-semibold text-[#143124]">No tables match this filter</p>
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className="mt-3 px-4 py-2 rounded-full bg-[#1B4332] text-white text-xs font-semibold cursor-pointer"
          >
            Show All Tables
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {filteredTables.map((t) => {
            const isCurrent = t.table === activeTable;

            return (
              <div
                key={t.table}
                className={`bg-white rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all shadow-2xs ${
                  isCurrent
                    ? 'border-[#1B4332] ring-2 ring-[#1B4332]/12'
                    : 'border-[#1B4332]/10 hover:border-[#1B4332]/25'
                }`}
              >
                <div className="space-y-3">
                  {/* Table Card Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2
                          className="text-lg font-semibold text-[#143124]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {t.table}
                        </h2>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full bg-[#1B4332] text-white text-[10px] font-bold">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#5C6B61] mt-0.5">
                        {t.trayCount > 0
                          ? `${t.trayCount} ${t.trayCount === 1 ? 'item' : 'items'} in tray`
                          : t.orders.length > 0
                            ? `${t.orders.length} saved ${t.orders.length === 1 ? 'order' : 'orders'}`
                            : 'Ready for guests'}
                      </p>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                        t.status === 'tray'
                          ? 'bg-[#FFF3EB] text-[#D96B27]'
                          : t.status === 'ordered'
                            ? 'bg-[#ECFDF5] text-[#15803D]'
                            : 'bg-[#FAF8F3] text-[#7B8A80]'
                      }`}
                    >
                      {t.status === 'tray'
                        ? 'Active Tray'
                        : t.status === 'ordered'
                          ? 'Order Saved'
                          : 'Available'}
                    </span>
                  </div>

                  {/* Tray Preview */}
                  {t.trayEntries.length > 0 && (
                    <div className="rounded-xl bg-[#FAF8F3] p-2.5 space-y-1.5 border border-[#1B4332]/8">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#1B4332]">
                        <span>Current Tray</span>
                        <span>₹{t.traySubtotal}</span>
                      </div>
                      <ul className="space-y-1 text-[11px] text-[#4B5A50]">
                        {t.trayEntries.slice(0, 3).map(({ item, quantity }) => (
                          <li key={item.id} className="flex justify-between gap-2">
                            <span className="truncate">
                              {quantity}× {item.name}
                            </span>
                            <span className="font-semibold shrink-0">
                              ₹{item.price * quantity}
                            </span>
                          </li>
                        ))}
                        {t.trayEntries.length > 3 && (
                          <li className="text-[10px] font-semibold text-[#D96B27]">
                            +{t.trayEntries.length - 3} more items
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Latest Saved Order Preview */}
                  {t.orders.length > 0 && (
                    <div className="rounded-xl bg-[#ECFDF5]/60 p-2.5 space-y-1 border border-[#15803D]/15">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#15803D]">
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {t.orders[0].id}
                        </span>
                        <span>₹{t.ordersTotal}</span>
                      </div>
                      <p className="text-[10px] text-[#4B5A50] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#15803D]" />
                        Latest at {t.orders[0].placedAt} • {t.orders.length}{' '}
                        {t.orders.length === 1 ? 'ticket' : 'tickets'}
                      </p>
                    </div>
                  )}

                  {t.status === 'available' && (
                    <div className="rounded-xl border border-dashed border-[#1B4332]/15 py-5 text-center text-xs text-[#7B8A80]">
                      No items ordered yet
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#1B4332]/8">
                  <button
                    type="button"
                    onClick={() => onSelectTableForMenu(t.table)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#133124] active:scale-95 transition-all cursor-pointer"
                  >
                    <Utensils className="w-3.5 h-3.5 text-[#F4A261]" />
                    <span>Menu</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenTableTray(t.table)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF8F3] border border-[#1B4332]/15 text-[#1B4332] text-xs font-semibold hover:bg-[#F2EDE2] active:scale-95 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#D96B27]" />
                    <span>Tray</span>
                  </button>

                  {t.status !== 'available' && (
                    <button
                      type="button"
                      onClick={() => onClearTableAll(t.table)}
                      title={`Clear ${t.table}`}
                      aria-label={`Clear ${t.table} tray and orders`}
                      className="p-2 rounded-xl bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] active:scale-95 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
