import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  UtensilsCrossed,
  Instagram,
  Facebook,
  Share2,
  ArrowUp,
  ChevronRight,
  Check,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export default function AboutFooter({ onSelectCategory, hasBottomCartBar }) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCategoryJump = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShareMenu = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${RESTAURANT_INFO.name} — Digital Menu`,
          text: 'Explore our authentic Telugu & Andhra menu (all dishes under ₹320).',
          url: shareUrl,
        });
        return;
      }
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // User cancelled share dialog
    }
  };

  const footerCategories = [
    { id: 'All', label: 'Full Menu' },
    { id: 'Starters', label: 'Starters' },
    { id: 'Biryanis', label: 'Dum Biryanis' },
    { id: 'Meals', label: 'Andhra Meals' },
    { id: 'Flavoured Rice', label: 'Flavoured Rice' },
  ];

  return (
    <footer id="about" className="bg-[#133124] text-[#FAF8F3] relative overflow-hidden">
      {/* Subtle Top Saffron-Green Accent Line */}
      <div className="h-1 bg-gradient-to-r from-[#1B4332] via-[#D96B27] to-[#1B4332]" />

      {/* Compact Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 border-b border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-9">
          {/* Column 1: Brand Identity, Short Intro & Socials */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1B4332] border border-white/15 flex items-center justify-center shadow-sm shrink-0">
                <UtensilsCrossed className="w-5 h-5 text-[#F4A261]" />
              </div>
              <div>
                <p
                  className="text-lg font-semibold text-white leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {RESTAURANT_INFO.name}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#F4A261] font-semibold">
                  {RESTAURANT_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
              Freshly ground spices, slow-cooked dum biryanis, homestyle meals, and fiery Andhra
              starters—every signature dish under ₹320.
            </p>

            {/* Social Media & Share */}
            <div className="flex items-center gap-2 pt-0.5">
              <a
                href="#home"
                aria-label="Instagram"
                className="w-8.5 h-8.5 rounded-full bg-white/10 hover:bg-[#D96B27] active:scale-95 text-white flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#home"
                aria-label="Facebook"
                className="w-8.5 h-8.5 rounded-full bg-white/10 hover:bg-[#D96B27] active:scale-95 text-white flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleShareMenu}
                className="inline-flex items-center gap-1.5 px-3.5 h-8.5 rounded-full bg-white/10 hover:bg-[#D96B27] active:scale-95 text-white text-xs font-semibold transition-all cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F4A261]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share Menu
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Column 2: Quick Menu Links (2-col on mobile for compact height) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4A261]">
              Menu Shortcuts
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2">
              {footerCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(cat.id)}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/75 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F4A261] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    <span>{cat.label}</span>
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#offers"
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/75 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#F4A261] group-hover:translate-x-0.5 transition-transform shrink-0" />
                  <span>Combo Offers</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Opening Hours */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4A261]">
              Opening Hours
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
              {RESTAURANT_INFO.hours.map((row) => (
                <div key={row.day}>
                  <p className="text-[11px] text-white/60">{row.day}</p>
                  <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#F4A261] shrink-0" />
                    <span>{row.time}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1B4332] border border-white/10 text-[11px] font-medium text-white/85">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
              Dine-In Tables Open
            </div>
          </div>

          {/* Column 4: Visit & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4A261]">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-2.5 text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4A261] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm leading-relaxed text-white/75">
                  {RESTAURANT_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F4A261] shrink-0" />
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="text-xs sm:text-sm hover:text-[#F4A261] transition-colors"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F4A261] shrink-0" />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="text-xs sm:text-sm hover:text-[#F4A261] transition-colors truncate"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Back-to-Top Bar */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-white/60 ${
          hasBottomCartBar ? 'pb-24 md:pb-4' : ''
        }`}
      >
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3 sm:gap-4">
          <span>Digital Menu • Prices in INR (₹)</span>
          <a
            href="#home"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold transition-all"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3 text-[#F4A261]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
