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
      <div className="relative rounded-3xl bg-gradient-to-br from-[#fcfbf7] via-[#f7f2e8] to-[#f1e9da] border border-[#d8c7a3] p-6 sm:p-10 lg:p-14 shadow-xl">
        {/* Ambient Sunlight Glows */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#c89b3c]/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#16271b]/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="relative z-10 space-y-10">
          {/* Header */}
          <div className="bundle-header flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#16271b] border border-[#c89b3c]/40 text-[#f5dfb0] text-xs font-bold tracking-wider uppercase shadow-xs">
                <Flame className="w-3.5 h-3.5 text-[#c89b3c]" />
                <span>MOST LOVED BY DEVOTEES • COMPLETE 3-PIECE RITUAL</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#16271b] leading-tight">
                The Complete Mysore{' '}
                <span className="italic text-[#9a7220]">
                  Chandan Sanctuary Trio
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#4a574d] leading-relaxed">
                Why choose one? Own the full sacred ritual: <strong>Pure Chandan Sticks</strong> for Agni Havan, <strong>Cold-Milled Kraft Pouch</strong> for daily skin radiance, and the <strong>Luxury Drawer Gift Box</strong> for heirloom gifting.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-1.5 bg-[#fcfbf7] border border-[#d8c7a3] rounded-2xl px-5 py-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2f5b3a]">
                <Clock className="w-3.5 h-3.5 text-[#2f5b3a]" />
                <span>Limited Aged Batch • Dispatches in 24 Hours</span>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-3xl font-bold text-[#16271b]">₹{totalPrice}</span>
                <span className="text-sm text-stone-400 line-through">₹{totalMrp}</span>
                <span className="text-xs font-bold text-[#f5dfb0] bg-[#16271b] px-2.5 py-0.5 rounded-full">
                  SAVE ₹{totalSavings}
                </span>
              </div>
              <span className="text-[11px] text-[#8f6a1e] font-semibold">
                + Apply code <strong className="underline">CHANDAN10</strong> at checkout for extra 10% OFF!
              </span>
            </div>
          </div>

          {/* 3 Parallax Product Cards */}
          <div className="bundle-cards-row grid grid-cols-1 md:grid-cols-3 gap-6">
            {bundleItems.map((item, idx) => (
              <div
                key={item.id}
                className={`bundle-item-card bundle-parallax-${idx + 1} bg-[#fcfbf7] rounded-2xl border border-[#e3d7be] p-4 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between`}
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#f7f2e8] border border-[#e6dac3] mb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-[#fcfbf7]/95 text-[#16271b] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#d8c7a3] shadow-xs">
                      0{idx + 1} • {idx === 0 ? 'SKIN LEPAM' : idx === 1 ? 'AGNI HAVAN' : 'ROYAL BOX'}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#16271b] line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#4a574d] mt-1 line-clamp-2">{item.shortDescription}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#e6dac3] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#8f6a1e]">{item.defaultSize}</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-bold text-[#16271b]">₹{item.price}</span>
                    <span className="text-[11px] text-stone-400 line-through">₹{item.originalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* High-Conversion CTA Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#d8c7a3]/60">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#4a574d]">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#8f6a1e]" />
                Free Insured Express Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2f5b3a]" />
                Lab-Certified Santalol Purity
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#9a7220]" />
                7-Day Purity Guarantee
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddBundle}
              className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm tracking-wide shadow-lg transition-all flex items-center justify-center gap-2.5 ${
                bundleAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50 hover:scale-[1.01]'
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
