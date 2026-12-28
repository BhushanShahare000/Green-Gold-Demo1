// Keep route validation and sidebar links on the same allowlist.
export const adminPaths = {
  Overview: 'dashboard',
  Orders: 'orders',
  Products: 'products',
  Categories: 'categories',
  Heritage: 'heritage',
  'The Apothecary': 'blog',
  Inventory: 'inventory',
  Customers: 'customers',
  Community: 'community',
  Coupons: 'coupons',
} as const;

export type Tab = keyof typeof adminPaths;

// Reject unknown segments and arbitrary return URLs.
export function findTab(section: unknown) {
  return (Object.keys(adminPaths) as Tab[]).find((tab) => adminPaths[tab] === section);
}

// Carry the selected reporting period into the orders drill-down.
export function adminUrl(tab: Tab, period = 0, pending = false) {
  const query = new URLSearchParams();
  if (period && (tab === 'Overview' || tab === 'Orders')) query.set('days', String(period));
  if (pending && tab === 'Orders') query.set('status', 'pending');
  return '/admin/' + adminPaths[tab] + (query.size ? '?' + query.toString() : '');
}
