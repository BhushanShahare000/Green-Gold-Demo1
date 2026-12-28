'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import type { Product as StoreProduct } from '@/lib/types';
import { gsap, useGSAP } from '@/lib/gsap';
import { Flame, Sparkles, ShoppingBag, Check } from 'lucide-react';

export default function ChandanDualityMarketing({ products }: { products: StoreProduct[] }) {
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
    { scope: sectionRef },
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5ebd4] text-[#16271b] text-xs font-bold tracking-wider uppercase border border-[#d8c7a3] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#9a7220]" />
          <span>ONE BOTANICAL • TWO SACRED DESTINIES</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#16271b] tracking-tight">
          The Two Realms of <span className="italic text-[#9a7220]">Mysore Chandan</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#4a574d] leading-relaxed">
          From ancient Vedic rituals to royal palatial beauty remedies, explore the twin powers of Green
          Gold Organics.
        </p>
      </div>

      <div className="duality-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* REALM 1: AGNI & HAVAN (THE STICKS) */}
        <div className="duality-card-left relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#f7f2e8] via-[#fcfbf7] to-[#fcfbf7] text-[#16271b] border border-[#e3d7be] p-8 sm:p-10 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between group">
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c89b3c]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5ebd4] border border-[#d8c7a3] text-[#16271b] text-xs font-bold tracking-wider uppercase shadow-xs">
                <Flame className="w-3.5 h-3.5 text-[#9a7220]" />
                <span>FOR SACRED AGNI & HAVAN</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#8f6a1e] bg-[#f7f2e8] px-2.5 py-0.5 rounded border border-[#e6dac3]">
                VEDIC YAJNA
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#e6dac3] bg-[#f7f2e8] shadow-md">
              <Image
                src="/images/products/chandan-sticks.jpg"
                alt="Chandan sticks in Agni Havan"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101c13]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-[#fcfbf7]/95 backdrop-blur-md px-3 py-1 rounded-lg border border-[#d8c7a3] text-[11px] text-[#16271b] font-bold shadow-sm">
                Natural Mature Heartwood Branch Cuts
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#16271b] leading-tight">
                Purify Your Sanctum with Sacred Fire
              </h3>
              <p className="text-xs sm:text-sm text-[#4a574d] leading-relaxed">
                When burned in home havans or temple yajnas, raw Chandan sticks release volatile santalols
                that neutralize airborne bacteria, elevate mood, and establish a profound meditative aura.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-[#16271b]">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Zero chemical dipping, zero artificial perfume coating</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Dense mature core timber produces white, fragrant sacred smoke</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Ideal for Navagraha Shanti, Diwali Puja, and daily Agnihotra</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-[#e6dac3] mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div>
              <span className="text-xs text-[#4a574d] font-medium">Sticks Bundle Starts At</span>
              <p className="font-serif text-2xl font-bold text-[#16271b]">₹749</p>
            </div>

            <button
              onClick={handleAddStick}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center gap-2 ${
                addedStick
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50'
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
        <div className="duality-card-right relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#f7f2e8] via-[#fcfbf7] to-[#fcfbf7] text-[#16271b] border border-[#e3d7be] p-8 sm:p-10 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between group">
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c89b3c]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5ebd4] border border-[#d8c7a3] text-[#16271b] text-xs font-bold tracking-wider uppercase shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#9a7220]" />
                <span>FOR FACE & SKINCARE LEPAM</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#8f6a1e] bg-[#f7f2e8] px-2.5 py-0.5 rounded border border-[#e6dac3]">
                AYURVEDIC GLOW
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#e6dac3] bg-[#f7f2e8] shadow-md">
              <Image
                src="/images/products/chandan-pouch.jpg"
                alt="Chandan powder for skin radiance"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101c13]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-[#fcfbf7]/95 backdrop-blur-md px-3 py-1 rounded-lg border border-[#d8c7a3] text-[11px] text-[#16271b] font-bold shadow-sm">
                Cold-Milled in Hermetic Kraft Pouch
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#16271b] leading-tight">
                Anoint Your Skin with Celestial Radiance
              </h3>
              <p className="text-xs sm:text-sm text-[#4a574d] leading-relaxed">
                Applied as a silky lepam with raw milk or rosewater, pure Chandan powder quenches
                inflammatory acne, lightens sun tan, refines open pores, and bestows an ethereal
                lit-from-within complexion.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-[#16271b]">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Stone-ground at sub-zero friction to retain 100% active santalols</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>Airtight Kraft zipper barrier locks in natural fragrance for 3 years</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] border border-[#d8c7a3] flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                  ✓
                </span>
                <span>The timeless royal bridal beauty secret since Vedic antiquity</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-[#e6dac3] mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div>
              <span className="text-xs text-[#4a574d] font-medium">Kraft Pouch Starts At</span>
              <p className="font-serif text-2xl font-bold text-[#16271b]">₹399</p>
            </div>

            <button
              onClick={handleAddPowder}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center gap-2 ${
                addedPowder
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50'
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
