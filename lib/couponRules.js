// Shared by Next.js and the standalone Express server. Never send the full list to shoppers.
/** @typedef {{id:string, code:string, type:'percent'|'fixed', value:number, minimum:number, maxDiscount:number|null, active:boolean}} Coupon */

/** @returns {Coupon[]} */
function defaultCoupons() {
  return ['CHANDAN10', 'GOLD10', 'AYUR10', 'GOLD20', 'HERBAL20', 'FIRST50'].map((code) => {
    const fixed = code === 'FIRST50';
    const twenty = code.endsWith('20');
    return {
      id: code,
      code,
      type: fixed ? 'fixed' : 'percent',
      value: fixed ? 50 : twenty ? 20 : 10,
      minimum: fixed ? 300 : twenty ? 1000 : 0,
      maxDiscount: null,
      active: true,
    };
  });
}

// Match case-insensitively and never discount shipping or more than the merchandise value.
/** @param {Coupon[]} coupons */
function evaluateCoupon(coupons, code, subtotal) {
  const normalized = typeof code === 'string' ? code.trim().toUpperCase() : '';
  const rule = coupons.find((c) => c.active && c.code === normalized);
  if (!rule) return { success: false, message: 'This coupon is invalid or inactive.' };
  if (!Number.isFinite(subtotal) || subtotal <= 0)
    return { success: false, message: 'A positive cart subtotal is required.' };
  if (subtotal < rule.minimum)
    return { success: false, message: rule.code + ' requires a minimum order of ₹' + rule.minimum };
  const amount = rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : rule.value;
  const discountAmount = Math.min(amount, subtotal, rule.maxDiscount ?? subtotal);
  if (discountAmount <= 0) return { success: false, message: 'Cart value is too low for this discount.' };
  return {
    success: true,
    code: rule.code,
    discountAmount,
    discountPercent: rule.type === 'percent' ? rule.value : undefined,
    message: 'Coupon applied. You save ₹' + discountAmount + '.',
  };
}

// Reprice the actual product IDs before testing minimum spend. Never accept a stale quote silently.
function priceOrder(store, body) {
  if (!Array.isArray(body.items) || !body.items.length) return { error: 'Cart items cannot be empty.' };
  const products = new Map(store.products.map((p) => [p.id, p]));
  const items = [];
  let subtotal = 0;
  for (const entry of body.items) {
    const product = products.get(entry?.productId);
    if (!product || !Number.isSafeInteger(entry.quantity) || entry.quantity < 1)
      return { error: 'Check the products and quantities in your cart.' };
    subtotal += product.price * entry.quantity;
    items.push({ ...entry, product, price: product.price });
  }
  if (!Number.isFinite(subtotal) || subtotal <= 0) return { error: 'Invalid order subtotal.' };
  let discount = 0;
  let couponCode;
  if (body.couponCode) {
    const result = evaluateCoupon(store.coupons ?? defaultCoupons(), body.couponCode, subtotal);
    if (!result.success) return { error: result.message, couponError: true };
    discount = result.discountAmount;
    couponCode = result.code;
  }
  const shippingFee = subtotal < 500 ? 50 : 0;
  const total = subtotal - discount + shippingFee;
  if ((body.discount ?? 0) !== discount)
    return {
      error: 'The discount changed. Review your cart and apply the coupon again.',
      couponError: true,
    };
  if (
    (body.total !== undefined && body.total !== total) ||
    (body.subtotal !== undefined && body.subtotal !== subtotal)
  )
    return { error: 'Prices changed. Review your cart before ordering.' };
  return { items, subtotal, discount, couponCode, shippingFee, total };
}

module.exports = { defaultCoupons, evaluateCoupon, priceOrder };
