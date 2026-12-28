'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Truck,
  Sparkles,
  Tag,
  CheckCircle2,
} from 'lucide-react';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    subtotal,
    discount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    shippingFee,
    total,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const freeDeliveryThreshold = 500;
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));
  const amountNeeded = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  return (
    <div
      aria-hidden={!isCartOpen}
      className={`fixed inset-0 z-50 overflow-hidden transition-visibility duration-300 ${
        isCartOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-[#101c13]/45 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div
          className={`w-screen max-w-md bg-[#fcfbf7] shadow-2xl border-l border-[#e3d7be] flex flex-col transform transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#e6dac3] flex items-center justify-between bg-[#f7f2e8]">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#9a7220]" />
              <h2 className="font-serif text-xl font-bold text-[#16271b]">
                Green Gold Basket
              </h2>
              <span className="text-xs bg-[#16271b] text-[#f5dfb0] font-bold px-2.5 py-0.5 rounded-full border border-[#c89b3c]/40">
                {items.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close basket"
              className="p-1.5 text-[#4a574d] hover:text-[#16271b] rounded-lg hover:bg-[#e6dac3]/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="px-4 py-3 bg-[#f7f2e8]/70 border-b border-[#e6dac3] text-xs">
            {amountNeeded > 0 ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-medium text-[#16271b]">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#9a7220]" />
                    Add <strong>₹{amountNeeded}</strong> more for Free Delivery!
                  </span>
                  <span className="font-semibold text-[#9a7220]">{progressPercent}%</span>
                </div>
                <div className="w-full bg-[#e6dac3] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#16271b] to-[#c89b3c] h-1.5 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-[#2f5b3a] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#2f5b3a]" />
                <span>Congratulations! You unlocked FREE Delivery across India</span>
              </div>
            )}
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto p-4 divide-y divide-[#e6dac3]">
            {items.length === 0 ? (
              <div className="text-center py-12 px-4 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#f7f2e8] border border-[#e3d7be] flex items-center justify-center text-[#9a7220] mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#16271b]">
                  Your basket is empty
                </h3>
                <p className="text-xs text-[#4a574d] mt-1.5 max-w-xs leading-relaxed">
                  Discover pure Mysore Chandan powders, sacred heartwood sticks, and organic herbal botanicals.
                </p>
                <Link
                  href="/products"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/40 text-xs font-bold rounded-xl hover:bg-[#1e3525] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#c89b3c]" />
                  Explore Chandan Store
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-3.5 flex gap-3 items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#e6dac3] bg-[#f7f2e8] flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#16271b] truncate">
                      {item.product.name}
                    </h4>
                    <span className="inline-block mt-0.5 text-[11px] text-[#8f6a1e] font-medium bg-[#f7f2e8] border border-[#e6dac3] px-1.5 py-0.5 rounded">
                      Size: {item.selectedSize}
                    </span>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#16271b]">
                        ₹{item.price * item.quantity}
                      </span>
                      {/* Quantity selector */}
                      <div className="flex items-center border border-[#d8c7a3] bg-white rounded-lg">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:bg-[#f7f2e8] text-[#16271b] rounded-l-lg transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#16271b]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:bg-[#f7f2e8] text-[#16271b] rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-[#e6dac3] bg-[#f7f2e8]/80 space-y-3">
              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#8f6a1e]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon: CHANDAN10"
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#d8c7a3] bg-white text-[#16271b] focus:outline-none focus:border-[#c89b3c] uppercase font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-[#16271b] text-[#f5dfb0] hover:bg-[#1e3525] border border-[#c89b3c]/40 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && (
                  <p
                    className={`text-[11px] font-medium ${
                      couponMsg.success ? 'text-[#2f5b3a]' : 'text-rose-600'
                    }`}
                  >
                    {couponMsg.message}
                  </p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between bg-[#f5ebd4] border border-[#d8c7a3] rounded-lg px-2.5 py-1 text-xs">
                    <span className="font-semibold text-[#16271b]">
                      Code: {appliedCoupon} applied
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs text-rose-700 font-medium hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1 text-xs text-[#4a574d] pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#16271b]">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#2f5b3a] font-medium">
                    <span>Coupon Savings</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>
                    {shippingFee === 0 ? (
                      <strong className="text-[#2f5b3a]">FREE</strong>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#16271b] pt-2 border-t border-[#e6dac3]">
                  <span>Total Amount</span>
                  <span className="text-[#16271b] font-serif text-lg">₹{total}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-2 pt-1">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50 font-bold rounded-xl text-xs uppercase tracking-wider shadow-md transition-all active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full block text-center py-2 text-xs font-semibold text-[#16271b] hover:text-[#9a7220] transition-colors"
                >
                  View Complete Cart Page &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

