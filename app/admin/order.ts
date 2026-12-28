import type { Order, CartItem } from '@/lib/types';
// The server resolves names for legacy items without changing stored orders.
export type AdminOrder = Omit<Order, 'items'> & { items: (CartItem & { displayName: string })[] };
