import { createContext, useContext } from 'react';
import type { Product } from '@/lib/types';
import type { AdminOrder as Order } from './order';
// A single dialog can be open. Missing product data means create mode.
export type Modal =
  | { kind: 'product'; product?: Product; categorySlug?: string }
  | { kind: 'order'; order: Order }
  | { kind: 'password' };
export type AdminActions = {
  show: (modal: Modal) => void;
  change: (url: string, method: string, message: string, body?: unknown) => Promise<boolean>;
  notify: (type: 'error' | 'success', text: string) => void;
};

// Share actions without passing customer data through the navigation.
export const Actions = createContext<AdminActions | null>(null);
export function useAdmin() {
  const actions = useContext(Actions);
  if (!actions) throw Error('Admin actions require AdminPanel');
  return actions;
}
