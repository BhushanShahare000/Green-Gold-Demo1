'use client';
import { Tag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

// Both cart views share the same validation and feedback.
export default function CouponForm() {
  const { appliedCoupon, applyCoupon, removeCoupon, couponChecking, couponError } = useCart();
  if (appliedCoupon)
    return (
      <div className="flex justify-between rounded-lg bg-emerald-50 p-3 text-xs font-bold text-emerald-900">
        <span>{appliedCoupon} applied</span>
        <button type="button" className="underline" onClick={removeCoupon}>
          Remove
        </button>
      </div>
    );
  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        applyCoupon(String(new FormData(event.currentTarget).get('code')));
      }}
    >
      <div className="flex gap-2">
        <label className="flex flex-1 min-w-0 items-center gap-2 rounded-lg bg-white border border-[#c89b3c]/40 px-3 py-2">
          <Tag className="w-4 h-4 text-[#8f6a1e]" />
          <input
            name="code"
            required
            maxLength={32}
            aria-label="Coupon code"
            placeholder="Enter coupon code"
            className="min-w-0 w-full text-xs uppercase placeholder:normal-case"
          />
        </label>
        <button
          disabled={couponChecking}
          className="rounded-lg bg-[#2f5b3a] text-white text-xs font-semibold px-4 disabled:opacity-60"
        >
          {couponChecking ? 'Checking…' : 'Apply'}
        </button>
      </div>
      {couponError && (
        <p role="alert" className="text-xs text-rose-700">
          {couponError}
        </p>
      )}
    </form>
  );
}
