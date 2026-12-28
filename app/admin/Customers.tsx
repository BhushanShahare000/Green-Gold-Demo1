'use client';
import { ChevronRight } from 'lucide-react';
import type { AdminOrder as Order } from './order';
import { card, title, muted, row, date, label, money, Empty } from './ui';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';

// Group delivery contacts, keeping the most recent order first.
export default function Customers({ orders }: { orders: Order[] }) {
  const { show } = useAdmin();
  const search = useSearch();
  const { matches } = search;
  // Ignore Indian dialing prefixes and avoid grouping contacts with missing numbers.
  const groups = new Map<string, Order[]>();
  for (const o of orders) {
    const key = String(o.shippingAddress.phone).replace(/\D/g, '').slice(-10) || o.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(o);
  }
  // A match on any past order reveals the contact's full history.
  const customers = Array.from(groups.values()).filter((group) =>
    group.some((o) =>
      matches(
        o.shippingAddress.fullName,
        o.shippingAddress.phone,
        o.shippingAddress.city,
        o.shippingAddress.email,
      ),
    ),
  );
  return (
    <>
      <Filters tab="Customers" search={search} />
      <section className={card}>
        <div className="p-5">
          <h2 className={title}>Order contacts ({customers.length})</h2>
          <p className={muted}>
            Grouped by delivery phone number across all orders. Expand to view order history.
          </p>
        </div>
        {!customers.length && <Empty>No matching customers.</Empty>}
        {customers.map((group) => {
          const latest = group[0],
            contact = latest.shippingAddress;
          return (
            <details key={latest.id} className="px-5 border-t border-[#efeade]">
              <summary className="cursor-pointer py-4 font-semibold">
                {contact.fullName} · {contact.phone}
                <span className="block mt-1 text-xs font-normal">
                  {contact.city} · {group.length} {group.length === 1 ? 'order' : 'orders'} · Last order{' '}
                  {date(latest.createdAt)}
                </span>
              </summary>
              {group.map((o) => (
                <button
                  key={o.id}
                  className={row + ' w-full hover:bg-[#faf8f2] text-left'}
                  onClick={() => show({ kind: 'order', order: o })}
                >
                  {o.orderNumber} · {date(o.createdAt)} · {label(o.orderStatus)}
                  <b className="ml-auto">{money(o.total)}</b>
                  <ChevronRight size={16} />
                </button>
              ))}
            </details>
          );
        })}
      </section>
    </>
  );
}
