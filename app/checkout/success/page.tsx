'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Package,
  Truck,
  Printer,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
} from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || `IH-${Date.now().toString().slice(-6)}`;
  const orderNumber = searchParams.get('orderNumber') || orderId;

  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + 4);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      {/* Celebration Header */}
      <div className="bg-white rounded-3xl border border-herbal-100 p-8 sm:p-12 text-center shadow-lg space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
          ORDER CONFIRMED & RECEIVED
        </span>

        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-gray-900">
          Thank You for Supporting Authentic Ayurveda!
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
          Your order has been recorded in our system. The Green Gold Organics team is preparing your pure Sandalwood and sacred botanicals batch with our signature tamper-proof seal.
        </p>

        {/* Order Details Pill */}
        <div className="mt-6 p-4 rounded-2xl bg-herbal-50 border border-herbal-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div>
            <p className="text-[11px] text-gray-500 font-semibold uppercase">Order Number</p>
            <p className="font-mono text-sm font-bold text-herbal-900">{orderNumber}</p>
          </div>
          <div>
            <p className="text-[11px] text-gray-500 font-semibold uppercase">Expected Delivery</p>
            <p className="text-xs font-bold text-gray-900">
              {deliveryDate.toLocaleDateString('en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-gray-500 font-semibold uppercase">Dispatch Hub</p>
            <p className="text-xs font-bold text-gray-900">Green Gold Organics Sanctuary</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>

          <Link
            href="/products"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-herbal-800 text-gold-200 text-xs font-bold hover:bg-herbal-900 flex items-center justify-center gap-2 shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>

      {/* Shipment Tracker Timeline */}
      <div className="bg-white rounded-3xl border border-herbal-100 p-6 sm:p-8 shadow-sm space-y-6">
        <h2 className="font-serif text-lg font-bold text-gray-900">Live Fulfillment Timeline</h2>

        <div className="relative pl-6 border-l-2 border-herbal-700 space-y-6">
          <div className="relative">
            <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-herbal-700 border-4 border-white shadow-sm" />
            <p className="text-xs font-bold text-herbal-900">Order Received & Verified</p>
            <p className="text-[11px] text-gray-500">
              Your details are verified. Receipt emailed to your account.
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-gold-400 border-4 border-white shadow-sm" />
            <p className="text-xs font-bold text-gray-900">Cold-Stabilized Packing in Progress</p>
            <p className="text-[11px] text-gray-500">
              Fresh stock inspected and sealed with tamper-proof botanical safety locks.
            </p>
          </div>

          <div className="relative opacity-60">
            <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-gray-300 border-4 border-white shadow-sm" />
            <p className="text-xs font-bold text-gray-700">Courier Handover & Transit</p>
            <p className="text-[11px] text-gray-400">
              Assigned to BlueDart / Delhivery Express. Tracking SMS will arrive on your phone.
            </p>
          </div>

          <div className="relative opacity-60">
            <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-gray-300 border-4 border-white shadow-sm" />
            <p className="text-xs font-bold text-gray-700">Out for Delivery</p>
            <p className="text-[11px] text-gray-400">
              Delivered safely to your doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto px-4 py-20 text-center text-sm text-gray-500">
          Loading Order Receipt...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}

