'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/data/products';
import { gsap, useGSAP } from '@/lib/gsap';
import {
  Flame,
  Sparkles,
  ShoppingBag,
  Check,
} from 'lucide-react';

export default function ChandanDualityMarketing() {
  const { addItem } = useCart();
  const [addedStick, setAddedStick] = useState(false);
  const [addedPowder, setAddedPowder] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.duality-header', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
      gsap.from('.duality-card-left', {
        x: -32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.duality-grid',
          start: 'top 82%',
          once: true,
        },
      });
      gsap.from('.duality-card-right', {
        x: 32,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.duality-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const stickProduct = products.find((p) => p.id === 'gg-02');
  const powderProduct = products.find((p) => p.id === 'gg-01');

  const handleAddStick = () => {
    if (stickProduct) {
      addItem(stickProduct, 1);
      setAddedStick(true);
      setTimeout(() => setAddedStick(false), 1800);
    }
  };

  const handleAddPowder = () => {
    if (powderProduct) {
      addItem(powderProduct, 1);
      setAddedPowder(true);
      setTimeout(() => setAddedPowder(false), 1800);
    }
  };

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 overflow-hidden">
      <div className="duality-header text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bold tracking-wider uppercase border border-amber-300 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>ONE BOTANICAL • TWO SACRED DESTINIES</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
          The Two Realms of Mysore Chandan
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          From ancient Vedic rituals to royal palatial beauty remedies, explore the twin powers of Green Gold Organics.
        </p>
      </div>

      <div className="duality-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* REALM 1: AGNI & HAVAN (THE STICKS) */}
        <div className="duality-card-left relative rounded-3xl overflow-hidden bg-gradient-to-b from-orange-50/90 via-amber-50/50 to-white text-stone-900 border-2 border-orange-300/80 p-8 sm:p-10 shadow-xl flex flex-col justify-between group">
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 border border-orange-300 text-orange-900 text-xs font-bold tracking-wider uppercase shadow-sm">
                <Flame className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                <span>FOR SACRED AGNI & HAVAN</span>
              </span>
              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                VEDIC YAJNA
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-orange-200 bg-stone-100 shadow-md">
              <Image
                src="/images/products/chandan-sticks.jpg"
                alt="Chandan sticks in Agni Havan"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-900/10 pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-orange-300 text-[11px] text-orange-950 font-bold shadow-sm">
                Natural Mature Heartwood Branch Cuts
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight">
                Purify Your Sanctum with Sacred Fire
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                When burned in home havans or temple yajnas, raw Chandan sticks release volatile santalols that neutralize airborne bacteria, elevate mood, and establish a profound meditative aura.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-stone-800">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-800 border border-orange-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Zero chemical dipping, zero artificial perfume coating</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-800 border border-orange-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Dense mature core timber produces white, fragrant sacred smoke</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-800 border border-orange-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Ideal for Navagraha Shanti, Diwali Puja, and daily Agnihotra</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-orange-100 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div>
              <span className="text-xs text-stone-500 font-medium">Sticks Bundle Starts At</span>
              <p className="font-serif text-2xl font-extrabold text-orange-900">₹749</p>
            </div>

            <button
              onClick={handleAddStick}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 ${
                addedStick
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-orange-600/20'
              }`}
            >
              {addedStick ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Havan Sticks</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* REALM 2: SKIN & DERMAL LEPAM (THE POWDER POUCH) */}
        <div className="duality-card-right relative rounded-3xl overflow-hidden bg-gradient-to-b from-amber-50/90 via-yellow-50/40 to-white text-stone-900 border-2 border-amber-300/80 p-8 sm:p-10 shadow-xl flex flex-col justify-between group">
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold tracking-wider uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" />
                <span>FOR FACE & SKINCARE LEPAM</span>
              </span>
              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                AYURVEDIC GLOW
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-amber-200 bg-stone-100 shadow-md">
              <Image
                src="/images/products/chandan-pouch.jpg"
                alt="Chandan powder for skin radiance"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-900/10 pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-amber-300 text-[11px] text-amber-950 font-bold shadow-sm">
                Cold-Milled in Hermetic Kraft Pouch
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight">
                Anoint Your Skin with Celestial Radiance
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Applied as a silky lepam with raw milk or rosewater, pure Chandan powder quenches inflammatory acne, lightens sun tan, refines open pores, and bestows an ethereal lit-from-within complexion.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-stone-800">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Stone-ground at sub-zero friction to retain 100% active santalols</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Airtight Kraft zipper barrier locks in natural fragrance for 3 years</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>The timeless royal bridal beauty secret since Vedic antiquity</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-amber-100 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div>
              <span className="text-xs text-stone-500 font-medium">Kraft Pouch Starts At</span>
              <p className="font-serif text-2xl font-extrabold text-amber-900">₹399</p>
            </div>

            <button
              onClick={handleAddPowder}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 ${
                addedPowder
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-700 hover:to-amber-600 text-white shadow-amber-600/20'
              }`}
            >
              {addedPowder ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Chandan Pouch</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
