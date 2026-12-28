import type { Order, Product } from '@/lib/types';

// Display the existing rupee values in the store's locale.
export const money = (amount: number) => '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 2 });
// Order timestamps and dashboard dates use Indian business days.
export const date = (value: string | Date) =>
  new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });

// Keep the storefront palette identical across admin sections.
export const card =
  'rounded-2xl border border-[#e6dfce] bg-white shadow-[0_3px_10px_#16271b04] overflow-hidden';
export const field =
  'rounded-xl border border-[#ded6c3] bg-white py-2.5 px-3 text-xs font-semibold min-w-0 max-w-full';
export const action =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-bold bg-[#16271b] text-[#f5dfb0] hover:bg-[#30533b]';
export const row = 'flex flex-wrap items-center gap-3 px-4 sm:px-6 py-4 border-t border-[#efeade]';
export const title = 'font-serif text-2xl font-bold';
export const muted = 'text-[#646c61] text-xs';
// Processing orders still need fulfilment.
export const pending = (o: Order) => ['PLACED', 'PROCESSING'].includes(o.orderStatus);
// Paused products remain unavailable even when physical stock exists.
export const available = (p: Product) => p.inStock && p.stockCount > 0;
// Flag only sellable products in the low stock count.
export const low = (p: Product) => available(p) && p.stockCount <= 10;
// Humanize the stored uppercase status.
export const label = (text: string) => text[0] + text.slice(1).toLowerCase();

// Use the same empty state for reports and filtered lists.
export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="px-5 py-10 text-center text-[#606b5e]">{children}</p>;
}
