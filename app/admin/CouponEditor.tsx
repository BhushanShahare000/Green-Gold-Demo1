import { useState } from 'react';
import type { Coupon } from '@/lib/couponRules';
import { useAdmin } from './actions';
import { field, title, card, action, muted } from './ui';

// All amounts use the store's existing whole-rupee convention.
export default function CouponEditor({ coupon, close }: { coupon?: Coupon; close: () => void }) {
  const [type, setType] = useState(coupon?.type ?? 'percent');
  const [saving, setSaving] = useState(false);
  const { change } = useAdmin();

  // Omit any previous percentage cap when switching to a fixed discount.
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const rule = {
      id: coupon?.id,
      code: data.get('code'),
      type,
      value: Number(data.get('value')),
      minimum: Number(data.get('minimum')),
      maxDiscount: type === 'percent' && data.get('cap') ? Number(data.get('cap')) : null,
      active: data.has('active'),
    };
    setSaving(true);
    try {
      const saved = await change(
        '/api/admin/coupons',
        coupon ? 'PUT' : 'POST',
        coupon ? 'Coupon updated' : 'Coupon created',
        rule,
      );
      if (saved) close();
    } finally {
      setSaving(false);
    }
  }
  return (
    <form onSubmit={save} className={card + ' max-w-2xl mx-auto p-5 sm:p-8 space-y-5'}>
      <h2 className={title}>{coupon ? 'Edit coupon' : 'New coupon'}</h2>
      <label className="grid gap-2">
        Coupon code
        <input
          required
          name="code"
          className={field + ' uppercase'}
          maxLength={32}
          autoComplete="off"
          placeholder="e.g. WELCOME10"
          defaultValue={coupon?.code}
        />
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="grid gap-2">
          Discount type
          <select
            className={field}
            value={type}
            onChange={(e) => setType(e.target.value as Coupon['type'])}
          >
            <option value="percent">Percentage (%)</option>
            <option value="fixed">Fixed amount (₹)</option>
          </select>
        </label>
        <label className="grid gap-2">
          Discount {type === 'percent' ? '(%)' : '(₹)'}
          <input
            className={field}
            name="value"
            type="number"
            required
            min={1}
            max={type === 'percent' ? 100 : undefined}
            defaultValue={coupon?.value}
          />
        </label>
        <label className="grid gap-2">
          Minimum spend (₹)
          <input
            className={field}
            type="number"
            name="minimum"
            min={0}
            defaultValue={coupon?.minimum ?? 0}
          />
        </label>
        {type === 'percent' && (
          <label className="grid gap-2">
            Maximum discount (₹)
            <input
              className={field}
              type="number"
              name="cap"
              min={1}
              placeholder="No limit"
              defaultValue={coupon?.maxDiscount ?? ''}
            />
          </label>
        )}
      </div>
      <label className="flex gap-2 font-bold">
        <input
          type="checkbox"
          name="active"
          className="accent-[#16271b]"
          defaultChecked={coupon?.active ?? true}
        />
        Active
      </label>
      <p className={muted}>
        Discounts apply to the product subtotal before shipping. One coupon per order.
      </p>
      <div className="flex gap-2 flex-wrap">
        <button disabled={saving} className={action}>
          {saving ? 'Saving…' : coupon ? 'Save changes' : 'Create coupon'}
        </button>
        <button type="button" disabled={saving} className={field} onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}
