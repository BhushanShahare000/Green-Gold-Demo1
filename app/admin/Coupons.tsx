'use client';
import { useState } from 'react';
import { Plus, Ticket } from 'lucide-react';
import type { Coupon } from '@/lib/couponRules';
import CouponEditor from './CouponEditor';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';
import { card, field, action, muted, money, row, Empty } from './ui';

// Keep the complete list private. Only the authenticated section supplies these records.
export default function Coupons({ coupons }: { coupons: Coupon[] }) {
  const { change } = useAdmin();
  const [editing, setEditing] = useState<Coupon | 'new' | null>(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const search = useSearch();
  const active = coupons.filter((c) => c.active).length;
  const visible = coupons.filter(
    (c) => search.matches(c.code) && (!status || c.active === (status === 'Active')),
  );

  // Toggle by ID to preserve other changes and avoid recreating deleted codes.
  async function update(c: Coupon, remove = false) {
    if (remove && !confirm('Delete ' + c.code + ' permanently? Existing orders will keep their discounts.'))
      return;
    setBusy(true);
    try {
      const message = remove ? ' deleted' : c.active ? ' deactivated' : ' activated';
      await change('/api/admin/coupons', remove ? 'DELETE' : 'PATCH', c.code + message, {
        id: c.id,
        active: !c.active,
      });
    } finally {
      setBusy(false);
    }
  }

  if (editing)
    return (
      <CouponEditor
        coupon={editing === 'new' ? undefined : editing}
        close={() => {
          setEditing(null);
          search.setQuery('');
          setStatus('');
        }}
      />
    );
  return (
    <>
      <div className="flex flex-wrap gap-3 justify-between">
        <Filters tab="Coupons" search={search} filtered={!!status} reset={() => setStatus('')}>
          <select
            className={field}
            aria-label="Coupon status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </Filters>
        <button className={action} onClick={() => setEditing('new')}>
          <Plus size={16} />
          Add coupon
        </button>
      </div>
      <section className={card}>
        <div className="flex items-center gap-2 p-5">
          <Ticket size={18} className="text-[#85631e]" />
          <b>{active} active</b>
          <span className={muted}>· {coupons.length - active} inactive</span>
        </div>
        {!visible.length && (
          <Empty>
            {coupons.length
              ? 'No coupons match your filters.'
              : 'Add your first coupon to offer a discount.'}
          </Empty>
        )}
        {visible.map((c) => (
          <div className={row} key={c.id}>
            <div className="flex-1 basis-44">
              <b className="tracking-wide text-sm">{c.code}</b>
              <p className={muted}>
                {c.type === 'percent' ? c.value + '%' : money(c.value)} off
                {c.minimum ? ' from ' + money(c.minimum) : ' · No minimum'}
                {c.maxDiscount ? ' · Up to ' + money(c.maxDiscount) : ''}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={c.active}
              aria-label={(c.active ? 'Deactivate ' : 'Activate ') + c.code}
              disabled={busy}
              onClick={() => update(c)}
              className="flex gap-2 items-center w-28 py-2 text-xs font-semibold"
            >
              <span className={'rounded-full p-1 w-10 ' + (c.active ? 'bg-[#23553a]' : 'bg-stone-400')}>
                <span
                  className={
                    'block bg-white w-4 h-4 rounded-full transition-transform ' +
                    (c.active ? 'translate-x-4' : '')
                  }
                />
              </span>
              {c.active ? 'Active' : 'Inactive'}
            </button>
            <div className="flex gap-2">
              <button className={field} disabled={busy} onClick={() => setEditing(c)}>
                Edit
              </button>
              <button
                className="text-red-800 px-2 font-semibold"
                disabled={busy}
                onClick={() => update(c, true)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
      <p className={muted}>
        Inactive codes cannot be applied or used at checkout. Past orders keep their original discounts.
      </p>
    </>
  );
}
