'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye } from 'lucide-react';
import type { AdminOrder as Order } from './order';
import { adminUrl } from './routes';
import { card, field, title, muted, row, date, label, money, pending, Empty } from './ui';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';

// Keep the status selector and the status filter in sync.
const statuses = ['PLACED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const;

// The dashboard receives only five recent orders. The orders route gets the selected period.
export default function Orders({
  orders,
  period,
  overview = false,
  initialPending = false,
  methods = [],
}: {
  orders: Order[];
  period: number;
  overview?: boolean;
  initialPending?: boolean;
  methods?: string[];
}) {
  const { show, change } = useAdmin();
  const tab = overview ? 'Overview' : 'Orders';
  const search = useSearch();
  const { matches } = search;
  const [status, setStatus] = useState(initialPending ? 'Pending' : '');
  const [payment, setPayment] = useState('');
  const [saving, setSaving] = useState('');
  // Combine the status, payment and text filters without mutating the source.
  const visible = orders.filter(
    (o) =>
      (!status || status === o.orderStatus || (status === 'Pending' && pending(o))) &&
      (!payment || payment === o.paymentMethod) &&
      matches(o.orderNumber, o.shippingAddress.fullName, o.shippingAddress.phone, o.shippingAddress.city),
  );
  // Refresh the server view only when the status update succeeds.
  async function update(id: string, value: Order['orderStatus']) {
    await change('/api/orders/' + id, 'PATCH', 'Order updated to ' + value, { status: value });
  }
  return (
    <>
      {!overview && (
        <Filters
          tab="Orders"
          search={search}
          filtered={!!(status || payment)}
          reset={() => {
            setStatus('');
            setPayment('');
          }}
        >
          <select
            className={field}
            aria-label="Order status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option>Pending</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {label(s)}
              </option>
            ))}
          </select>
          <select
            className={field}
            aria-label="Payment method"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
          >
            <option value="">All payments</option>
            {methods.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Filters>
      )}
      <section className={card}>
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 gap-2">
          <h2 className={title}>
            {tab === 'Overview' ? 'Recent active orders' : 'Orders (' + visible.length + ')'}
          </h2>
          {tab === 'Overview' && (
            <Link
              href={adminUrl('Orders', period)}
              className="flex gap-2 items-center font-bold text-xs text-[#795815]"
            >
              View all <ArrowRight size={14} />
            </Link>
          )}
        </div>
        {!visible.length && <Empty>No orders match this view.</Empty>}
        {visible.map((o) => (
          <div key={o.id} className={row}>
            <button
              onClick={() => show({ kind: 'order', order: o })}
              className="text-left flex-1 basis-32 hover:underline"
            >
              <b>{o.orderNumber}</b>
              <p className={muted}>{date(o.createdAt)}</p>
            </button>
            <div className="flex-1 basis-32">
              <b>{o.shippingAddress.fullName}</b>
              <p className={muted}>{o.shippingAddress.city}</p>
            </div>
            <div className="w-24">
              <b>{money(o.total)}</b>
              <p className={muted}>{o.paymentMethod}</p>
            </div>
            {tab === 'Overview' ? (
              <span
                className={
                  'text-center text-xs font-semibold w-28 py-1.5 rounded-full ' +
                  (pending(o) ? 'bg-[#fcf1d7] text-[#815a12]' : 'bg-[#e7f1e6] text-[#29533c]')
                }
              >
                {label(o.orderStatus)}
              </span>
            ) : (
              <select
                aria-label={'Status ' + o.orderNumber}
                className={field}
                disabled={!!saving}
                value={o.orderStatus}
                onChange={async (e) => {
                  const value = e.target.value as Order['orderStatus'];
                  if (value === 'CANCELLED' && !confirm('Cancel ' + o.orderNumber + '?')) return;
                  setSaving(o.id);
                  try {
                    await update(o.id, value);
                  } finally {
                    setSaving('');
                  }
                }}
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {label(s)}
                  </option>
                ))}
              </select>
            )}
            <button
              onClick={() => show({ kind: 'order', order: o })}
              aria-label={'View ' + o.orderNumber}
              className="p-2 rounded-lg hover:bg-[#f7f2e8]"
            >
              <Eye size={17} />
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
