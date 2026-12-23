'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/data/products';
import { gsap, useGSAP } from '@/lib/gsap';
import { Sparkles, ShoppingBag, Check, ShieldCheck, Truck, Flame, Clock } from 'lucide-react';

export default function SacredBundleConversion() {
  const { addItem, setIsCartOpen } = useCart();
  const [bundleAdded, setBundleAdded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const powder = products.find((p) => p.id === 'gg-01');
  const sticks = products.find((p) => p.id === 'gg-02');
  const box = products.find((p) => p.id === 'gg-03');

  const bundleItems = [powder, sticks, box].filter(Boolean) as typeof products;
  const totalPrice = bundleItems.reduce((sum, item) => sum + item.price, 0);
  const totalMrp = bundleItems.reduce((sum, item) => sum + item.originalPrice, 0);
  const totalSavings = totalMrp - totalPrice;

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.bundle-header', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.bundle-item-card', {
        y: 42,
        opacity: 0,
        scale: 0.94,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bundle-cards-row',
          start: 'top 84%',
          once: true,
        },
      });

      // Scroll-scrubbed parallax depth across the 3 ritual cards
      gsap.to('.bundle-parallax-1', {
        y: -16,
        ease: 'none',
        scrollTrigger: { trigger: '.bundle-cards-row', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.bundle-parallax-2', {
        y: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.bundle-cards-row', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.bundle-parallax-3', {
        y: -12,
        ease: 'none',
        scrollTrigger: { trigger: '.bundle-cards-row', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    },
    { scope: sectionRef }
  );

  const handleAddBundle = () => {
    bundleItems.forEach((item) => addItem(item, 1));
    setBundleAdded(true);
    setTimeout(() => {
      setIsCartOpen(true);
    }, 350);
    setTimeout(() => setBundleAdded(false), 2400);
  };

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-hidden">
      <div className="relative rounded-3xl bg-gradient-to-br from-[#fffdf8] via-[#fef7e6] to-[#faeacc] border-2 border-amber-400/70 p-6 sm:p-10 lg:p-14 shadow-2xl">
        {/* Ambient Sunlight Glows */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-400/20 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-orange-400/15 rounded-full blur-[110px] pointer-events-none" />

        <div className="relative z-10 space-y-10">
          {/* Header */}
          <div className="bundle-header flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 border border-orange-300 text-orange-950 text-xs font-extrabold tracking-wider uppercase shadow-xs">
                <Flame className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                <span>MOST LOVED BY DEVOTEES • COMPLETE 3-PIECE RITUAL</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 leading-tight">
                The Complete Mysore{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700">
                  Chandan Sanctuary Trio
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Why choose one? Own the full sacred ritual: <strong>Pure Chandan Sticks</strong> for Agni Havan, <strong>Cold-Milled Kraft Pouch</strong> for daily skin radiance, and the <strong>Luxury Drawer Gift Box</strong> for heirloom gifting.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-1.5 bg-white/95 border border-amber-300 rounded-2xl px-5 py-3.5 shadow-md">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Limited Aged Batch • Dispatches in 24 Hours</span>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-3xl font-extrabold text-stone-900">₹{totalPrice}</span>
                <span className="text-sm text-stone-400 line-through">₹{totalMrp}</span>
                <span className="text-xs font-extrabold text-white bg-emerald-600 px-2.5 py-0.5 rounded-full">
                  SAVE ₹{totalSavings}
                </span>
              </div>
              <span className="text-[11px] text-amber-900 font-semibold">
                + Apply code <strong className="underline">CHANDAN10</strong> at checkout for extra 10% OFF!
              </span>
            </div>
          </div>

          {/* 3 Parallax Product Cards */}
          <div className="bundle-cards-row grid grid-cols-1 md:grid-cols-3 gap-6">
            {bundleItems.map((item, idx) => (
              <div
                key={item.id}
                className={`bundle-item-card bundle-parallax-${idx + 1} bg-white rounded-2xl border border-amber-200/90 p-4 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between`}
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-amber-50 border border-amber-100 mb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-white/95 text-amber-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">
                      0{idx + 1} • {idx === 0 ? 'SKIN LEPAM' : idx === 1 ? 'AGNI HAVAN' : 'ROYAL BOX'}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-stone-900 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">{item.shortDescription}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-900">{item.defaultSize}</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-stone-900">₹{item.price}</span>
                    <span className="text-[11px] text-stone-400 line-through">₹{item.originalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* High-Conversion CTA Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-amber-300/60">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-700">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                Free Insured Express Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Lab-Certified Santalol Purity
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                7-Day Purity Guarantee
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddBundle}
              className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-extrabold text-sm tracking-wide shadow-xl transition-all flex items-center justify-center gap-2.5 ${
                bundleAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 hover:from-amber-700 hover:to-orange-600 text-white shadow-amber-600/30 hover:scale-[1.02]'
              }`}
            >
              {bundleAdded ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Complete Trio Added! Opening Basket...</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Claim Complete Ritual Trio • ₹{totalPrice}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
