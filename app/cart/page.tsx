'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    discount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    shippingFee,
    total,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(
    null
  );

  const freeDeliveryThreshold = 500;
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));
  const amountNeeded = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setCouponFeedback(res);
    if (res.success) {
      setCouponCode('');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-20 h-20 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl font-extrabold text-stone-900">
          Your Green Gold Basket is Empty
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
          You haven&apos;t added any Mysore Sandalwood or organic botanical creations yet. Explore our Chandan sticks, Kraft powder pouches, and luxury gift boxes.
        </p>
        <div className="pt-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Discover Chandan Collection</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="border-b border-amber-200 pb-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
            CHECKOUT PREPARATION
          </span>
          <h1 className="mt-1 font-serif text-3xl font-extrabold text-stone-900">
            Shopping Basket ({items.length} {items.length === 1 ? 'item' : 'items'})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-rose-600 hover:underline font-semibold"
        >
          Clear Basket
        </button>
      </div>

      {/* Free Shipping Progress Alert */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs">
        {amountNeeded > 0 ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between font-medium text-amber-950">
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-700" />
                Add items worth <strong>₹{amountNeeded}</strong> more to get <strong>FREE Delivery</strong> across India!
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-amber-200/70 rounded-full h-2 overflow-hidden">
              <div
                className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-emerald-800 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>You have unlocked FREE Express Delivery for this order!</span>
          </div>
        )}
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Cart Items Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-amber-200/80 shadow-sm divide-y divide-amber-100 overflow-hidden">
          {items.map((item) => (
            <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-20 h-20 rounded-2xl object-cover border border-herbal-100 flex-shrink-0"
              />

              <div className="flex-1 min-w-0 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-herbal-700">
                  {item.product.category}
                </span>
                <h3 className="font-serif text-sm sm:text-base font-bold text-gray-900 truncate">
                  <Link href={`/products/${item.product.slug}`} className="hover:text-herbal-800">
                    {item.product.name}
                  </Link>
                </h3>
                <span className="inline-block text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md font-medium">
                  Pack Size: {item.selectedSize}
                </span>
              </div>

              {/* Price & Quantity Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                {/* Quantity */}
                <div className="flex items-center border border-gray-200 rounded-xl bg-white p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1.5 text-gray-500 hover:text-gray-900"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-gray-900">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1.5 text-gray-500 hover:text-gray-900"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Total Item Price */}
                <div className="text-right min-w-[70px]">
                  <p className="font-serif text-base font-bold text-gray-900">
                    ₹{item.price * item.quantity}
                  </p>
                  <p className="text-[10px] text-gray-400">₹{item.price} each</p>
                </div>

                {/* Remove */}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-gray-400 hover:text-rose-600 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="p-4 sm:p-6 bg-amber-50/50 flex items-center justify-between">
            <Link
              href="/products"
              className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1.5"
            >
              <span>&larr; Continue Browsing Collection</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-amber-200/90 p-6 shadow-sm space-y-6">
            <h2 className="font-serif text-lg font-bold text-stone-900">Order Summary</h2>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="block text-xs font-semibold text-stone-700">
                Have a Promo Code?
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-2.5 w-3.5 h-3.5 text-stone-400" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Try CHANDAN10"
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-amber-200 uppercase font-semibold focus:outline-none focus:border-amber-600"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-xl hover:bg-amber-700"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <p
                  className={`text-[11px] font-medium ${
                    couponFeedback.success ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
              {appliedCoupon && (
                <div className="flex items-center justify-between bg-amber-100/70 border border-amber-300 rounded-xl px-3 py-2 text-xs">
                  <span className="font-bold text-amber-950">Coupon &ldquo;{appliedCoupon}&rdquo; Active</span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-rose-600 font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            {/* Price Calculations */}
            <div className="space-y-3 pt-2 text-xs text-stone-600 border-t border-amber-100">
              <div className="flex justify-between">
                <span>Cart Subtotal</span>
                <span className="font-bold text-stone-900">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Special Coupon Savings</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping &amp; Handling</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-emerald-700">FREE</strong>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm sm:text-base font-bold text-stone-900 pt-3 border-t border-amber-200">
                <span>Total Payable</span>
                <span className="font-serif text-lg text-amber-950">₹{total}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <Link
              href="/checkout"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to Delivery & Payment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Badges */}
            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-gray-500 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Safe & Encrypted 256-bit Checkout • COD Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

