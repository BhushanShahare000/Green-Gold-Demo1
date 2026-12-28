'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShippingAddress } from '@/lib/types';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  QrCode,
  Banknote,
  ChevronLeft,
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    discount,
    shippingFee,
    total,
    appliedCoupon,
    couponChecking,
    couponError,
    removeCoupon,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    addressLine1: '',
    addressLine2: '',
    city: 'Nagpur',
    state: 'Maharashtra',
    pincode: '440010',
    landmark: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'CARD'>('COD');
  const [upiId, setUpiId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-gray-900">Your basket is empty</h1>
        <p className="text-xs text-gray-600">Please add products to your basket before checking out.</p>
        <Link
          href="/products"
          className="inline-block px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white text-xs font-bold rounded-xl shadow-md"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errs.phone = 'Valid 10-digit mobile number required for delivery updates';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Valid email address required for invoice receipt';
    }
    if (!formData.addressLine1.trim()) errs.addressLine1 = 'House/Building address is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.state.trim()) errs.state = 'State is required';
    if (!formData.pincode.trim() || formData.pincode.length < 6) {
      errs.pincode = 'Valid 6-digit PIN code required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (couponChecking || !validate()) return;

    setIsSubmitting(true);

    try {
      const orderPayload = {
        items,
        subtotal,
        discount,
        shippingFee,
        total,
        couponCode: appliedCoupon || undefined,
        shippingAddress: formData,
        paymentMethod,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();

      if (data.success && data.order) {
        clearCart();
        router.push(`/checkout/success?orderId=${data.order.id}&orderNumber=${data.order.orderNumber}`);
      } else {
        if (data.couponError) removeCoupon();
        alert(data.message || 'Error processing order. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      alert('The order could not be confirmed. Please check your order status before retrying.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 mb-3"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Shopping Basket</span>
        </Link>
        <h1 className="font-serif text-3xl font-bold text-gray-900">Secure Express Checkout</h1>
        <p className="text-xs text-gray-500 mt-1">
          Complete your delivery details to receive authentic Mysore Sandalwood & pure botanicals from Green
          Gold Organics.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Form Details */}
        <div className="lg:col-span-7 space-y-8">
          {/* Section 1: Contact & Delivery Address */}
          <div className="bg-white rounded-3xl border border-herbal-100 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-herbal-100">
              <span className="w-7 h-7 rounded-full bg-herbal-800 text-gold-200 text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="font-serif text-lg font-bold text-gray-900">Delivery Address & Contact</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Recipient Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Rahul Deshmukh"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
                {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Mobile Number (10 Digits) *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
                {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address (For Tax Invoice) *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
                {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
              </div>

              {/* Address Line 1 */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Flat, House No., Apartment, Building *
                </label>
                <input
                  type="text"
                  required
                  value={formData.addressLine1}
                  onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                  placeholder="e.g. Flat 302, Green Orchid Apartments"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
                {errors.addressLine1 && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.addressLine1}</p>
                )}
              </div>

              {/* Address Line 2 */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Street, Colony, Area, Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={formData.addressLine2}
                  onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                  placeholder="e.g. Near Ram Nagar Ground, Baji Prabhu Nagar"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">PIN Code *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  placeholder="e.g. 440010"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
                {errors.pincode && <p className="text-[11px] text-rose-600 mt-1">{errors.pincode}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Nagpur"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium"
                />
              </div>

              {/* State */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">State *</label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700 font-medium bg-white"
                >
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Other">Other States & UTs</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="bg-white rounded-3xl border border-amber-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-amber-100">
              <span className="w-7 h-7 rounded-full bg-amber-600 text-white text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="font-serif text-lg font-bold text-stone-900">Payment Option</h2>
            </div>

            <div className="space-y-3">
              {/* Cash on Delivery */}
              <label
                className={`p-4 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                  paymentMethod === 'COD'
                    ? 'border-amber-600 bg-amber-50/50'
                    : 'border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-1 text-amber-600 focus:ring-amber-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-xs sm:text-sm text-gray-900">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      Zero Surcharge
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Pay securely using cash or QR code when the delivery partner arrives at your door.
                  </p>
                </div>
              </label>

              {/* UPI Instant */}
              <label
                className={`p-4 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-amber-600 bg-amber-50/50'
                    : 'border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'UPI'}
                  onChange={() => setPaymentMethod('UPI')}
                  className="mt-1 text-amber-600 focus:ring-amber-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-xs sm:text-sm text-gray-900">
                      Instant UPI / QR / Google Pay
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Pay via GPay, PhonePe, Paytm, or BHIM. Instant order confirmation.
                  </p>

                  {paymentMethod === 'UPI' && (
                    <div className="mt-3 pt-3 border-t border-herbal-200">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi or mobile@okhdfcbank"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-herbal-700"
                      />
                    </div>
                  )}
                </div>
              </label>

              {/* Cards / Netbanking */}
              <label
                className={`p-4 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                  paymentMethod === 'CARD'
                    ? 'border-amber-600 bg-amber-50/50'
                    : 'border-stone-200 hover:border-amber-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'CARD'}
                  onChange={() => setPaymentMethod('CARD')}
                  className="mt-1 text-amber-600 focus:ring-amber-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-700" />
                    <span className="font-bold text-xs sm:text-sm text-gray-900">
                      Debit / Credit Card & Netbanking
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    All major Indian banks, RuPay, Visa, MasterCard supported with 3D Secure OTP.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Confirmation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-herbal-100 p-6 shadow-sm space-y-6">
            <h2 className="font-serif text-lg font-bold text-gray-900">Review Items ({items.length})</h2>

            {/* Items mini list */}
            <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-herbal-100 pr-1">
              {items.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-xl object-cover border border-herbal-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-[11px] text-gray-500">
                      Qty: {item.quantity} • {item.selectedSize}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-gray-900">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 pt-3 border-t border-herbal-100 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping Delivery</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-emerald-700">FREE</strong>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t border-herbal-200">
                <span>Total Amount</span>
                <span className="font-serif text-xl text-herbal-950">₹{total}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            {couponError && (
              <p role="alert" className="text-rose-700 text-sm">
                {couponError} Review your total before ordering.
              </p>
            )}
            {couponChecking && <p role="status">Checking coupon…</p>}
            <button
              type="submit"
              disabled={isSubmitting || couponChecking}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-herbal-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Generating Order & Invoice...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Confirm & Place Order (₹{total})</span>
                </>
              )}
            </button>

            {/* Delivery Timeline Pill */}
            <div className="p-3 bg-herbal-50 rounded-xl border border-herbal-200/60 text-xs text-herbal-900 space-y-1">
              <div className="flex items-center gap-2 font-semibold">
                <Truck className="w-4 h-4 text-herbal-700" />
                <span>Estimated Delivery: 3 to 5 Business Days</span>
              </div>
              <p className="text-[11px] text-gray-500">
                Dispatched directly from Green Gold Organics Sanctuary with insured courier & SMS tracking
                link.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
