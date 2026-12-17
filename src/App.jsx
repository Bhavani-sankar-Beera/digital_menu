import React, { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryNav from './components/CategoryNav';
import FilterBar from './components/FilterBar';
import MenuSection from './components/MenuSection';
import SpecialOffers from './components/SpecialOffers';
import AboutFooter from './components/AboutFooter';
import CartDrawer from './components/CartDrawer';
import TableBar from './components/TableBar';
import TableDashboard from './components/TableDashboard';
import { MENU_ITEMS } from './data/menuData';
import {
  TABLE_OPTIONS,
  getInitialActiveTable,
  getTableItemCount,
  loadTableCarts,
  loadTableOrders,
  saveActiveTable,
  saveTableCarts,
  saveTableOrders,
} from './utils/tableStorage';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Table-wise carts & demo orders persisted in localStorage
  const [activeTable, setActiveTable] = useState(() => getInitialActiveTable());
  const [tableCarts, setTableCarts] = useState(() => loadTableCarts());
  const [tableOrders, setTableOrders] = useState(() => loadTableOrders());

  const [activeView, setActiveView] = useState('menu'); // 'menu' | 'dashboard'
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    saveActiveTable(activeTable);
  }, [activeTable]);

  useEffect(() => {
    saveTableCarts(tableCarts);
  }, [tableCarts]);

  useEffect(() => {
    saveTableOrders(tableOrders);
  }, [tableOrders]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  // Current active table's cart map
  const cartMap = useMemo(() => tableCarts[activeTable] || {}, [tableCarts, activeTable]);

  // Category item counts for CategoryNav badges
  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered and sorted items
  const filteredItems = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const filtered = MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (dietFilter === 'veg' && !item.isVeg) {
        return false;
      }
      if (dietFilter === 'non-veg' && item.isVeg) {
        return false;
      }
      if (onlyPopular && !item.isPopular) {
        return false;
      }
      if (normalizedSearch) {
        const matchName = item.name.toLowerCase().includes(normalizedSearch);
        const matchDesc = item.description.toLowerCase().includes(normalizedSearch);
        const matchSub = item.subcategory.toLowerCase().includes(normalizedSearch);
        if (!matchName && !matchDesc && !matchSub) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [activeCategory, searchQuery, dietFilter, onlyPopular, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    dietFilter !== 'all' ||
    onlyPopular ||
    sortBy !== 'featured';

  const handleClearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setDietFilter('all');
    setOnlyPopular(false);
    setSortBy('featured');
  };

  const handleChangeTable = (nextTable) => {
    setActiveTable(nextTable);
    const count = Object.values(tableCarts[nextTable] || {}).reduce(
      (sum, entry) => sum + entry.quantity,
      0
    );
    showToast(
      count > 0
        ? `Switched to ${nextTable} (${count} saved ${count === 1 ? 'item' : 'items'})`
        : `Switched to ${nextTable}`
    );
  };

  // Table-scoped cart interactions
  const handleAddToCart = (item) => {
    setTableCarts((prev) => {
      const currentTableCart = prev[activeTable] || {};
      const existing = currentTableCart[item.id];
      return {
        ...prev,
        [activeTable]: {
          ...currentTableCart,
          [item.id]: {
            item,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
      };
    });
    showToast(`Added ${item.name} to ${activeTable}`);
  };

  const handleDecrementCart = (itemId) => {
    setTableCarts((prev) => {
      const currentTableCart = prev[activeTable] || {};
      const existing = currentTableCart[itemId];
      if (!existing) return prev;

      if (existing.quantity <= 1) {
        const nextTableCart = { ...currentTableCart };
        delete nextTableCart[itemId];
        return {
          ...prev,
          [activeTable]: nextTableCart,
        };
      }

      return {
        ...prev,
        [activeTable]: {
          ...currentTableCart,
          [itemId]: {
            ...existing,
            quantity: existing.quantity - 1,
          },
        },
      };
    });
  };

  const handleRemoveFromCart = (itemId) => {
    setTableCarts((prev) => {
      const currentTableCart = prev[activeTable] || {};
      const nextTableCart = { ...currentTableCart };
      delete nextTableCart[itemId];
      return {
        ...prev,
        [activeTable]: nextTableCart,
      };
    });
  };

  const handleClearCart = () => {
    setTableCarts((prev) => ({
      ...prev,
      [activeTable]: {},
    }));
  };

  const handleConfirmDemoOrder = (tableNo, summary) => {
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      tableNo,
      items: summary.items,
      subtotal: summary.subtotal,
      gst: summary.gst,
      total: summary.total,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setTableOrders((prev) => ({
      ...prev,
      [tableNo]: [newOrder, ...(prev[tableNo] || [])],
    }));

    setTableCarts((prev) => ({
      ...prev,
      [tableNo]: {},
    }));

    showToast(`Saved demo order ${newOrder.id} for ${tableNo}`);
  };

  const handleClearTableOrders = (tableNo) => {
    setTableOrders((prev) => ({
      ...prev,
      [tableNo]: [],
    }));
  };

  const handleAddCombo = (offer) => {
    const comboItems = MENU_ITEMS.filter((m) => offer.itemsToAdd.includes(m.id));
    if (comboItems.length === 0) return;

    setTableCarts((prev) => {
      const nextTableCart = { ...(prev[activeTable] || {}) };
      for (const item of comboItems) {
        const existing = nextTableCart[item.id];
        nextTableCart[item.id] = {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        };
      }
      return {
        ...prev,
        [activeTable]: nextTableCart,
      };
    });
    showToast(`Added "${offer.title}" to ${activeTable}`);
  };

  const cartItems = useMemo(
    () =>
      Object.values(cartMap).filter(
        (entry) => entry?.item && typeof entry.item.price === 'number' && entry.quantity > 0
      ),
    [cartMap]
  );
  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );
  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cartItems]
  );

  const activeTablesCount = useMemo(() => {
    return TABLE_OPTIONS.filter((table) => {
      const hasTray = getTableItemCount(tableCarts, table) > 0;
      const hasOrders = (tableOrders?.[table] || []).length > 0;
      return hasTray || hasOrders;
    }).length;
  }, [tableCarts, tableOrders]);

  const handleClearTableAll = (tableNo) => {
    setTableCarts((prev) => ({ ...prev, [tableNo]: {} }));
    setTableOrders((prev) => ({ ...prev, [tableNo]: [] }));
    showToast(`Cleared ${tableNo}`);
  };

  const handleClearAllDemoData = () => {
    setTableCarts({});
    setTableOrders({});
    showToast('Reset all table trays & orders');
  };

  const handleOpenDashboard = () => {
    setActiveView('dashboard');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFocusMenuSearch = () => {
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1A241E] overflow-x-clip">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(val) => setSearchQuery(val)}
        onFocusSearch={handleFocusMenuSearch}
        activeTable={activeTable}
        onChangeTable={handleChangeTable}
        tableCarts={tableCarts}
        tableOrders={tableOrders}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          if (view === 'dashboard' && typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        activeTablesCount={activeTablesCount}
      />

      <main className="flex-1">
        {activeView === 'dashboard' ? (
          <TableDashboard
            activeTable={activeTable}
            tableCarts={tableCarts}
            tableOrders={tableOrders}
            onSelectTableForMenu={(tableNo) => {
              handleChangeTable(tableNo);
              setActiveView('menu');
              setTimeout(() => {
                const menuEl = document.getElementById('menu');
                if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 60);
            }}
            onOpenTableTray={(tableNo) => {
              setActiveTable(tableNo);
              setIsCartOpen(true);
            }}
            onClearTableAll={handleClearTableAll}
            onClearAllDemoData={handleClearAllDemoData}
            onBackToMenu={() => setActiveView('menu')}
          />
        ) : (
          <>
            <Hero totalItems={MENU_ITEMS.length} />

            {/* Main Interactive Menu Section */}
            <section id="menu" className="py-7 sm:py-14 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
              <TableBar
                activeTable={activeTable}
                onSelectTable={handleChangeTable}
                tableCarts={tableCarts}
                tableOrders={tableOrders}
                onOpenDashboard={handleOpenDashboard}
              />

              <CategoryNav
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                categoryCounts={categoryCounts}
              />

              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                dietFilter={dietFilter}
                onDietFilterChange={setDietFilter}
                onlyPopular={onlyPopular}
                onTogglePopular={() => setOnlyPopular((prev) => !prev)}
                sortBy={sortBy}
                onSortChange={setSortBy}
                hasActiveFilters={hasActiveFilters}
                onClearFilters={handleClearFilters}
                resultCount={filteredItems.length}
              />

              <MenuSection
                items={filteredItems}
                cartMap={cartMap}
                onAddToCart={handleAddToCart}
                onDecrementCart={handleDecrementCart}
                onClearFilters={handleClearFilters}
                activeCategory={activeCategory}
              />
            </section>

            <SpecialOffers onAddCombo={handleAddCombo} />
          </>
        )}
      </main>

      <AboutFooter
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setActiveView('menu');
        }}
        hasBottomCartBar={cartCount > 0}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        activeTable={activeTable}
        onChangeTable={handleChangeTable}
        tableCarts={tableCarts}
        cartItems={cartItems}
        tableOrders={tableOrders}
        onIncrement={handleAddToCart}
        onDecrement={handleDecrementCart}
        onRemove={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onConfirmDemoOrder={handleConfirmDemoOrder}
        onClearTableOrders={handleClearTableOrders}
      />

      {/* Mobile Floating Bottom Cart Bar (QR Menu Experience) */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-3.5 right-3.5 z-30 md:hidden animate-pop-in">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#1B4332] text-white shadow-xl shadow-[#133124]/30 border border-white/15 active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/12 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#F4A261]" />
              </div>
              <div className="text-left">
                <p className="text-xs text-white/75">
                  {activeTable} • {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </p>
                <p className="text-sm font-bold">₹{cartSubtotal} + taxes</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D96B27] text-xs font-bold">
              View Tray
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      )}

      {/* Subtle Add-to-Tray Toast */}
      {toastMessage && (
        <div className="fixed bottom-22 md:bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none animate-pop-in w-max max-w-[90vw]">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#133124] text-white text-xs sm:text-sm font-medium shadow-lg border border-white/10">
            <CheckCircle2 className="w-4 h-4 text-[#F4A261]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
