import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  ReceiptText,
  Clock,
  Database,
} from 'lucide-react';
import { VegIndicator } from './FoodCard';
import { RESTAURANT_INFO } from '../data/menuData';
import { TABLE_OPTIONS, getTableItemCount } from '../utils/tableStorage';

export default function CartDrawer({
  isOpen,
  onClose,
  activeTable,
  onChangeTable,
  tableCarts,
  cartItems,
  tableOrders,
  onIncrement,
  onDecrement,
  onRemove,
  onClearCart,
  onConfirmDemoOrder,
  onClearTableOrders,
}) {
  const [activeTab, setActiveTab] = useState('tray'); // 'tray' | 'orders'
  const [justConfirmed, setJustConfirmed] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const currentTableOrders = tableOrders?.[activeTable] || [];

  const handleConfirmOrder = () => {
    onConfirmDemoOrder(activeTable, {
      items: cartItems,
      subtotal,
      gst,
      total,
    });
    setJustConfirmed(true);
    setTimeout(() => {
      setJustConfirmed(false);
    }, 3500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Table Order Tray"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#133124]/50 backdrop-blur-xs animate-backdrop-in"
        onClick={onClose}
      />

      {/* Drawer Panel: Bottom sheet on mobile, right slide-over on tablet/desktop */}
      <aside className="relative z-10 w-full sm:max-w-md bg-[#FAF8F3] h-[90dvh] sm:h-full rounded-t-3xl sm:rounded-none flex flex-col shadow-2xl border-t sm:border-t-0 sm:border-l border-[#1B4332]/10 overflow-hidden animate-sheet-up">
        {/* Mobile Pull Handle */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-white">
          <span className="w-10 h-1 rounded-full bg-[#1B4332]/20" />
        </div>
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#1B4332]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1B4332] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#F4A261]" />
            </div>
            <div>
              <h2
                className="text-lg font-semibold text-[#143124] leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {activeTable} Tray
              </h2>
              <p className="text-[11px] text-[#5C6B61] flex items-center gap-1">
                <Database className="w-3 h-3 text-[#D96B27]" />
                Saved locally per table • {RESTAURANT_INFO.shortName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-full hover:bg-[#F2EDE2] text-[#1B4332] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Table Switcher Strip */}
        <div className="px-4 py-2.5 bg-[#F4EFE4] border-b border-[#1B4332]/10 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C6B61]">
            <span>SWITCH TABLE (DEMO LOCAL STORAGE)</span>
            <span className="text-[#1B4332]">{activeTable}</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {TABLE_OPTIONS.map((table) => {
              const count = getTableItemCount(tableCarts, table);
              const orderCount = (tableOrders?.[table] || []).length;
              const isSelected = table === activeTable;

              return (
                <button
                  key={table}
                  type="button"
                  onClick={() => {
                    onChangeTable(table);
                    setJustConfirmed(false);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4332] text-white shadow-2xs'
                      : 'bg-white text-[#2D3B32] border border-[#1B4332]/12 hover:border-[#1B4332]/30'
                  }`}
                >
                  <span>{table}</span>
                  {(count > 0 || orderCount > 0) && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        isSelected
                          ? 'bg-[#D96B27] text-white'
                          : 'bg-[#FFF3EB] text-[#D96B27]'
                      }`}
                    >
                      {count > 0 ? count : `${orderCount}✓`}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Drawer Tabs: Active Tray vs Saved Table Orders */}
        <div className="px-4 pt-3 pb-2 bg-[#FAF8F3] border-b border-[#1B4332]/10 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('tray')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'tray'
                ? 'bg-white text-[#1B4332] shadow-2xs border border-[#1B4332]/15'
                : 'text-[#5C6B61] hover:text-[#1B4332]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Active Tray ({cartItems.reduce((s, e) => s + e.quantity, 0)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-white text-[#1B4332] shadow-2xs border border-[#1B4332]/15'
                : 'text-[#5C6B61] hover:text-[#1B4332]'
            }`}
          >
            <ReceiptText className="w-3.5 h-3.5" />
            Saved Orders ({currentTableOrders.length})
          </button>
        </div>

        {/* Tab 1: Active Tray */}
        {activeTab === 'tray' ? (
          cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              {justConfirmed ? (
                <div className="space-y-4 max-w-xs">
                  <div className="w-16 h-16 rounded-full bg-[#ECFDF5] border border-[#15803D]/20 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#15803D]" />
                  </div>
                  <h3
                    className="text-xl font-semibold text-[#143124]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Order Saved for {activeTable}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C6B61] leading-relaxed">
                    Your demo table order is stored in browser local storage. Switch to{' '}
                    <strong>Saved Orders</strong> to review it or continue adding dishes.
                  </p>
                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="px-5 py-2.5 rounded-full bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#133124] cursor-pointer"
                    >
                      View {activeTable} Saved Orders
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2 rounded-full text-xs font-semibold text-[#5C6B61] hover:text-[#1B4332] cursor-pointer"
                    >
                      Add More Dishes
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-20 h-20 rounded-full bg-white border border-[#1B4332]/10 flex items-center justify-center mb-4 shadow-2xs">
                    <ShoppingBag className="w-8 h-8 text-[#D96B27]" />
                  </div>
                  <h3
                    className="text-xl font-semibold text-[#143124]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeTable} tray is empty
                  </h3>
                  <p className="text-sm text-[#5C6B61] mt-2 max-w-xs leading-relaxed">
                    Add Andhra starters, dum biryanis, meals, or flavoured rice. Each table&apos;s
                    items are saved automatically in local storage.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#133124] transition-colors cursor-pointer"
                  >
                    Browse Menu
                    <ArrowRight className="w-4 h-4 text-[#F4A261]" />
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="px-4 pt-3 flex items-center justify-between text-xs">
                <span className="text-[#5C6B61]">
                  Items for <strong className="text-[#143124]">{activeTable}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Clear {activeTable} Tray
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cartItems.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#1B4332]/10 p-3 flex items-center gap-3 shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F2EDE2]"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <VegIndicator isVeg={item.isVeg} />
                        <h4 className="text-sm font-semibold text-[#143124] truncate">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-xs text-[#5C6B61] mt-0.5">₹{item.price} each</p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center gap-1 bg-[#FAF8F3] border border-[#1B4332]/15 rounded-full p-0.5">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#1B4332] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold text-[#143124]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(item)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#1B4332] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-bold text-[#1B4332]">
                            ₹{item.price * quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#7B8A80] hover:text-[#B91C1C] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Totals */}
              <div className="bg-white border-t border-[#1B4332]/10 p-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C6B61]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#1A241E]">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#5C6B61]">
                    <span>GST (5%)</span>
                    <span className="font-medium text-[#1A241E]">₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#143124] pt-2 border-t border-[#1B4332]/10">
                    <span>Estimated Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="w-full py-3.5 rounded-full bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#133124] active:scale-[0.99] transition-all shadow-md cursor-pointer"
                >
                  Save {activeTable} Demo Order • ₹{total}
                </button>

                <p className="text-[11px] text-center text-[#7B8A80]">
                  Stored locally per table in browser storage • Demo only
                </p>
              </div>
            </>
          )
        ) : (
          /* Tab 2: Saved Demo Orders for Selected Table */
          <div className="flex-1 flex flex-col overflow-hidden">
            {currentTableOrders.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-white border border-[#1B4332]/10 flex items-center justify-center mb-4">
                  <ReceiptText className="w-7 h-7 text-[#5C6B61]" />
                </div>
                <h3
                  className="text-lg font-semibold text-[#143124]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  No saved orders for {activeTable}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C6B61] mt-1.5 max-w-xs leading-relaxed">
                  Add dishes to {activeTable} and click &ldquo;Save {activeTable} Demo Order&rdquo;
                  to persist a demo kitchen ticket in local storage.
                </p>
              </div>
            ) : (
              <>
                <div className="px-4 pt-3 flex items-center justify-between text-xs">
                  <span className="text-[#5C6B61]">
                    {currentTableOrders.length} saved demo{' '}
                    {currentTableOrders.length === 1 ? 'order' : 'orders'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onClearTableOrders(activeTable)}
                    className="font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    Clear {activeTable} History
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {currentTableOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl border border-[#1B4332]/10 p-4 space-y-3 shadow-2xs"
                    >
                      <div className="flex items-center justify-between border-b border-[#1B4332]/8 pb-2">
                        <div>
                          <span className="text-xs font-bold text-[#1B4332]">{order.id}</span>
                          <p className="text-[11px] text-[#5C6B61] flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-[#D96B27]" />
                            {order.placedAt}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#15803D] text-[11px] font-semibold">
                          Saved (Demo)
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-xs">
                        {order.items.map(({ item, quantity }) => (
                          <li key={item.id} className="flex items-center justify-between gap-2">
                            <span className="text-[#2D3B32] flex items-center gap-1.5 truncate">
                              <VegIndicator isVeg={item.isVeg} />
                              <span className="truncate">
                                {quantity} × {item.name}
                              </span>
                            </span>
                            <span className="font-semibold text-[#143124] shrink-0">
                              ₹{item.price * quantity}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 border-t border-[#1B4332]/8 flex items-center justify-between text-xs font-bold text-[#143124]">
                        <span>Total (incl. 5% GST)</span>
                        <span className="text-sm text-[#1B4332]">₹{order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
