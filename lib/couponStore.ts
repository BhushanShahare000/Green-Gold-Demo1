import { randomUUID } from 'node:crypto';
import { getStore, saveStore } from './db';
import { ContentError } from './contentStore';
import type { Coupon } from './couponRules';

// Keep a stable ID so a code can be renamed without changing order history.
export function saveCoupon(body: Partial<Coupon>, method: string) {
  const store = getStore();
  const current = store.coupons.find((c) => c.id === body.id);
  if (method !== 'POST' && !current) throw new ContentError('Coupon not found.');

  if (method === 'DELETE') {
    store.coupons = store.coupons.filter((c) => c.id !== body.id);
  } else {
    if (typeof body.active !== 'boolean') throw new ContentError('Choose active or inactive.');
    // A quick toggle must never overwrite a newer edit to the discount.
    if (method === 'PATCH' && current) current.active = body.active;
    else {
      const code = typeof body.code === 'string' ? body.code.trim().toUpperCase() : '';
      if (!/^[A-Z0-9][A-Z0-9_-]{0,31}$/.test(code))
        throw new ContentError('Use up to 32 letters, numbers, hyphens or underscores.');
      if (store.coupons.some((c) => c.code === code && (method === 'POST' || c !== current)))
        throw new ContentError('This coupon code already exists.');
      const { type, value, minimum = 0, maxDiscount = null, active } = body;
      if (type !== 'percent' && type !== 'fixed') throw new ContentError('Choose a discount type.');
      if (!Number.isSafeInteger(value) || value <= 0 || (type === 'percent' && value > 100))
        throw new ContentError('Enter a positive whole discount. Percentages cannot exceed 100%.');
      if (!Number.isSafeInteger(minimum) || minimum < 0)
        throw new ContentError('Enter a non-negative minimum spend.');
      if (maxDiscount !== null && (!Number.isSafeInteger(maxDiscount) || maxDiscount <= 0))
        throw new ContentError('Enter a positive discount cap.');
      const rule: Coupon = {
        id: method === 'POST' ? randomUUID() : current.id,
        code,
        type,
        value,
        minimum,
        maxDiscount: type === 'percent' ? maxDiscount : null,
        active,
      };
      if (method === 'POST') store.coupons.unshift(rule);
      else Object.assign(current, rule);
    }
  }
  saveStore(store);
}
