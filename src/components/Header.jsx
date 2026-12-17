import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, UtensilsCrossed } from 'lucide-react';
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
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Offers', href: '#offers' },
    { label: 'About Us', href: '#about' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#1B4332]/10 transition-colors">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 sm:h-18 gap-2 sm:gap-3">
          {/* Logo & Brand Name */}
          <a
            href="#home"
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
            aria-label={RESTAURANT_INFO.name}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1B4332] text-[#FAF8F3] flex items-center justify-center shadow-sm group-hover:bg-[#133124] group-active:scale-95 transition-all">
              <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5 text-[#F4A261]" />
            </div>
            <div className="leading-tight">
              <span
                className="block text-[15px] sm:text-lg font-semibold tracking-tight text-[#1B4332]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {RESTAURANT_INFO.name}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium tracking-wide uppercase text-[#D96B27]">
                Authentic Andhra Kitchen
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#2D3B32] hover:text-[#D96B27] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#D96B27] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Custom Table Switcher + Search + Cart + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop/Tablet Table Selector */}
            <div className="hidden sm:block">
              <TableSelector
                activeTable={activeTable}
                onChangeTable={onChangeTable}
                tableCarts={tableCarts}
              />
            </div>

            {/* Desktop Inline Search */}
            <div className="hidden xl:flex items-center relative w-52">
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

            {/* Mobile/Tablet Search Icon Button */}
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                if (onFocusSearch) onFocusSearch();
              }}
              className="xl:hidden p-2 sm:p-2.5 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332] hover:bg-[#F2EDE2] active:scale-95 transition-all"
              aria-label="Toggle search"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#1B4332] text-white hover:bg-[#133124] active:scale-95 transition-all shadow-sm cursor-pointer"
              aria-label={`Open ${activeTable} cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#F4A261]" />
              <span className="text-xs sm:text-sm font-semibold hidden sm:inline">Tray</span>
              <span
                className={`min-w-5 h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                  cartCount > 0 ? 'bg-[#D96B27] text-white scale-100' : 'bg-white/15 text-white'
                }`}
              >
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full bg-white border border-[#1B4332]/12 text-[#1B4332] hover:bg-[#F2EDE2] active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Table Selector Strip (Uses custom animated bottom-sheet TableSelector) */}
        <div className="sm:hidden pb-2.5 pt-0.5 flex items-center justify-between gap-2 border-t border-[#1B4332]/6">
          <span className="text-[11px] font-medium text-[#5C6B61]">
            Dining Table • <span className="text-[#1B4332] font-semibold">Saved locally</span>
          </span>
          <TableSelector
            activeTable={activeTable}
            onChangeTable={onChangeTable}
            tableCarts={tableCarts}
            compact
          />
        </div>

        {/* Mobile Expandable Search Input */}
        {mobileSearchOpen && (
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
                onClick={handleNavClick}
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
