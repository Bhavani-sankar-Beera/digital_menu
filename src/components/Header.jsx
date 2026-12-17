import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, UtensilsCrossed, LayoutGrid } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import TableSelector from './TableSelector';

export default function Header({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onFocusSearch,
  activeTable,
  onChangeTable,
  tableCarts,
  tableOrders,
  activeView,
  onChangeView,
  activeTablesCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Offers', href: '#offers' },
    { label: 'About Us', href: '#about' },
  ];

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (activeView !== 'menu') {
      onChangeView('menu');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/94 backdrop-blur-md border-b border-[#1B4332]/10 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Main Header Row */}
        <div className="flex items-center justify-between h-14 sm:h-18 gap-2">
          {/* Logo & Brand Name (truncates gracefully on narrow 360px phones) */}
          <a
            href="#home"
            onClick={() => onChangeView('menu')}
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
            aria-label={RESTAURANT_INFO.name}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1B4332] text-[#FAF8F3] flex items-center justify-center shadow-sm group-hover:bg-[#133124] group-active:scale-95 transition-all shrink-0">
              <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5 text-[#F4A261]" />
            </div>
            <div className="leading-tight min-w-0">
              <span
                className="block text-[15px] sm:text-lg font-semibold tracking-tight text-[#1B4332] truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {RESTAURANT_INFO.name}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium tracking-wide uppercase text-[#D96B27] truncate">
                Authentic Andhra Kitchen
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (activeView !== 'menu') {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className="text-sm font-medium text-[#2D3B32] hover:text-[#D96B27] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#D96B27] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onChangeView(activeView === 'dashboard' ? 'menu' : 'dashboard')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeView === 'dashboard'
                  ? 'bg-[#1B4332] text-white shadow-2xs'
                  : 'bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#F2EDE2]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#D96B27]" />
              <span>Dashboard</span>
              {activeTablesCount > 0 && (
                <span
                  className={`min-w-4 h-4 px-1 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    activeView === 'dashboard'
                      ? 'bg-[#D96B27] text-white'
                      : 'bg-[#FFF3EB] text-[#D96B27]'
                  }`}
                >
                  {activeTablesCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop/Tablet Table Selector */}
            <div className="hidden sm:block">
              <TableSelector
                activeTable={activeTable}
                onChangeTable={onChangeTable}
                tableCarts={tableCarts}
                tableOrders={tableOrders}
              />
            </div>

            {/* Desktop Inline Search */}
            {activeView === 'menu' && (
              <div className="hidden xl:flex items-center relative w-48">
                <Search className="w-4 h-4 text-[#5C6B61] absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search dishes..."
                  aria-label="Search menu items"
                  className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#1B4332]/15 rounded-full focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 transition-all placeholder:text-[#7B8A80]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-2.5 text-[#5C6B61] hover:text-[#1B4332]"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Mobile/Tablet Search Icon Button */}
            <button
              type="button"
              onClick={() => {
                if (activeView !== 'menu') onChangeView('menu');
                setMobileSearchOpen((prev) => !prev);
                if (onFocusSearch) onFocusSearch();
              }}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332] hover:bg-[#F2EDE2] active:scale-95 transition-all flex items-center justify-center"
              aria-label="Toggle search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-4 rounded-full bg-[#1B4332] text-white hover:bg-[#133124] active:scale-95 transition-all shadow-sm cursor-pointer"
              aria-label={`Open ${activeTable} cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#F4A261]" />
              <span className="text-xs sm:text-sm font-semibold hidden sm:inline">Tray</span>
              <span
                className={`min-w-5 h-5 px-1 rounded-full text-[11px] font-bold flex items-center justify-center transition-all ${
                  cartCount > 0 ? 'bg-[#D96B27] text-white' : 'bg-white/15 text-white'
                }`}
              >
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332] hover:bg-[#F2EDE2] active:scale-95 transition-all flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Table & Dashboard Strip (Clean 1-line bar on < 640px) */}
        <div className="sm:hidden pb-2.5 pt-1.5 flex items-center justify-between gap-2 border-t border-[#1B4332]/8">
          <TableSelector
            activeTable={activeTable}
            onChangeTable={onChangeTable}
            tableCarts={tableCarts}
            tableOrders={tableOrders}
            compact
          />

          <button
            type="button"
            onClick={() => onChangeView(activeView === 'dashboard' ? 'menu' : 'dashboard')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
              activeView === 'dashboard'
                ? 'bg-[#1B4332] text-white shadow-2xs'
                : 'bg-white border border-[#1B4332]/15 text-[#1B4332]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#D96B27]" />
            <span>{activeView === 'dashboard' ? 'Back to Menu' : 'Dashboard'}</span>
            {activeView !== 'dashboard' && activeTablesCount > 0 && (
              <span className="min-w-4 h-4 px-1 rounded-full bg-[#FFF3EB] text-[#D96B27] text-[10px] font-bold flex items-center justify-center">
                {activeTablesCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Expandable Search Input */}
        {mobileSearchOpen && activeView === 'menu' && (
          <div className="xl:hidden pb-3 pt-1 animate-dropdown-in">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5C6B61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search biryani, chicken 65, pulihora..."
                autoFocus
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#1B4332]/20 rounded-xl focus:outline-none focus:border-[#1B4332] shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6B61]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden pb-3.5 pt-2 border-t border-[#1B4332]/10 grid grid-cols-2 gap-1.5 animate-dropdown-in"
            aria-label="Mobile Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (activeView !== 'menu') {
                    e.preventDefault();
                  }
                  handleNavClick(link.href);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/8 text-xs font-semibold text-[#1B4332] hover:bg-[#F2EDE2] active:scale-[0.98] transition-all text-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
