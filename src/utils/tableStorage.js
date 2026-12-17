export const TABLE_OPTIONS = [
  'Table 01',
  'Table 02',
  'Table 03',
  'Table 04',
  'Table 05',
  'Table 06',
  'Table 07',
  'Table 08',
];

const STORAGE_KEYS = {
  activeTable: 'kartheya_active_table_v1',
  tableCarts: 'kartheya_table_carts_v1',
  tableOrders: 'kartheya_table_orders_v1',
};

function safeReadJSON(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors cleanly
  }
}

function isValidCartEntry(entry) {
  return Boolean(
    entry &&
      typeof entry === 'object' &&
      entry.item &&
      typeof entry.item === 'object' &&
      typeof entry.item.id === 'string' &&
      typeof entry.item.name === 'string' &&
      typeof entry.item.price === 'number' &&
      typeof entry.quantity === 'number' &&
      entry.quantity > 0
  );
}

export function getInitialActiveTable() {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.activeTable);
      if (saved && TABLE_OPTIONS.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return 'Table 04';
}

export function saveActiveTable(tableNo) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.activeTable, tableNo);
  } catch {
    // Ignore storage errors
  }
}

export function loadTableCarts() {
  const data = safeReadJSON(STORAGE_KEYS.tableCarts, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};

  const sanitized = {};
  for (const [table, entries] of Object.entries(data)) {
    if (!TABLE_OPTIONS.includes(table) || !entries || typeof entries !== 'object') {
      continue;
    }
    const cleanEntries = {};
    for (const [itemId, entry] of Object.entries(entries)) {
      if (isValidCartEntry(entry)) {
        cleanEntries[itemId] = entry;
      }
    }
    if (Object.keys(cleanEntries).length > 0) {
      sanitized[table] = cleanEntries;
    }
  }
  return sanitized;
}

export function saveTableCarts(tableCarts) {
  safeWriteJSON(STORAGE_KEYS.tableCarts, tableCarts);
}

export function loadTableOrders() {
  const data = safeReadJSON(STORAGE_KEYS.tableOrders, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};

  const sanitized = {};
  for (const [table, orders] of Object.entries(data)) {
    if (!TABLE_OPTIONS.includes(table) || !Array.isArray(orders)) {
      continue;
    }
    const cleanOrders = orders.filter(
      (o) =>
        o &&
        typeof o === 'object' &&
        typeof o.id === 'string' &&
        Array.isArray(o.items) &&
        typeof o.total === 'number'
    );
    if (cleanOrders.length > 0) {
      sanitized[table] = cleanOrders;
    }
  }
  return sanitized;
}

export function saveTableOrders(tableOrders) {
  safeWriteJSON(STORAGE_KEYS.tableOrders, tableOrders);
}

export function getTableItemCount(tableCarts, tableNo) {
  const entries = Object.values(tableCarts?.[tableNo] || {});
  return entries.reduce(
    (sum, entry) =>
      entry?.item && typeof entry.quantity === 'number' && entry.quantity > 0
        ? sum + entry.quantity
        : sum,
    0
  );
}
