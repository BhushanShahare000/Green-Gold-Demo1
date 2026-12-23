'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/data/products';
import { gsap, useGSAP } from '@/lib/gsap';
import { Sparkles, ShoppingBag, Check, ArrowRight, ShieldCheck } from 'lucide-react';

const spotlightMeta = [
  {
    tag: '01 • SKIN RADIANCE',
    productId: 'gg-01',
    fallbackImage: '/images/products/chandan-pouch.jpg',
    bullets: ['Cold-milled Mysore heartwood', 'Hermetic Kraft zipper pouch'],
    accent: 'from-amber-600 to-amber-500',
    parallaxClass: 'lg:translate-y-4',
  },
  {
    tag: '02 • COLLECTOR BOX',
    productId: 'gg-03',
    fallbackImage: '/images/products/chandan-box.jpg',
    bullets: ['Obsidian gold-foil drawer box', 'Complete 4-piece ritual suite'],
    accent: 'from-amber-700 via-orange-500 to-amber-600',
    parallaxClass: 'lg:-translate-y-4',
  },
  {
    tag: '03 • AGNI & SAHANA',
    productId: 'gg-02',
    fallbackImage: '/images/products/chandan-sticks.jpg',
    bullets: ['25+ yr aged Santalum album', 'Pure white non-toxic Havan smoke'],
    accent: 'from-orange-600 to-amber-600',
    parallaxClass: 'lg:translate-y-4',
  },
];

export default function ChandanParallaxStory() {
  const { addItem, setIsCartOpen } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Lightweight GPU-only horizontal watermark scrub
      gsap.fromTo(
        '.spotlight-watermark',
        { xPercent: 5 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      // Smooth stagger entrance for the 3 flagship cards
      gsap.from('.spotlight-card', {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.spotlight-grid',
          start: 'top 86%',
          once: true,
        },
      });

      // Subtle desktop-only parallax separation without scroll-locking
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.spotlight-parallax-0', {
          y: -18,
          ease: 'none',
          scrollTrigger: { trigger: '.spotlight-grid', start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
        gsap.to('.spotlight-parallax-1', {
          y: 20,
          ease: 'none',
          scrollTrigger: { trigger: '.spotlight-grid', start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
        gsap.to('.spotlight-parallax-2', {
          y: -14,
          ease: 'none',
          scrollTrigger: { trigger: '.spotlight-grid', start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleQuickAdd = (product: (typeof products)[number] | undefined) => {
    if (!product) return;
    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => setIsCartOpen(true), 250);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-20 bg-gradient-to-b from-[#fdfcf9] via-[#f8f0df] to-[#fdfcf9] overflow-hidden border-y border-amber-900/10"
    >
      {/* Lightweight Horizontal Background Watermark */}
      <div className="hidden sm:block absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden opacity-[0.05]">
        <p className="spotlight-watermark font-serif text-[7rem] lg:text-[10rem] font-black whitespace-nowrap text-amber-900 tracking-tighter">
          SANTALUM ALBUM • MYSORE CHANDAN • GREEN GOLD ORGANICS •
        </p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-amber-300 text-amber-900 text-[11px] font-extrabold uppercase tracking-widest shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            SIGNATURE MYSORE COLLECTION
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            Three Expressions of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700">
              Pure Chandan
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Shop our core Mysore Sandalwood line—crafted for sacred Agni rituals, radiant skin lepam, and royal gifting.
          </p>
        </div>

        <div className="spotlight-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {spotlightMeta.map((meta, idx) => {
            const p = products.find((item) => item.id === meta.productId);
            if (!p) return null;

            return (
              <div
                key={p.id}
                className={`spotlight-card spotlight-parallax-${idx} ${meta.parallaxClass} bg-white/95 rounded-3xl border-2 border-amber-300/80 p-5 sm:p-6 shadow-xl hover:shadow-2xl transition-shadow flex flex-col justify-between`}
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-amber-50 border border-amber-200 mb-4">
                    <Image
                      src={p.image || meta.fallbackImage}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-amber-950 text-[10px] font-extrabold tracking-wider uppercase border border-amber-300 shadow-xs">
                      {meta.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-lg bg-stone-950/85 text-amber-300 text-[11px] font-bold">
                      {p.defaultSize}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-extrabold text-stone-900 leading-snug">
                    <Link href={`/products/${p.slug}`} className="hover:text-amber-800 transition-colors">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 line-clamp-2">{p.shortDescription}</p>

                  <ul className="mt-3 space-y-1.5">
                    {meta.bullets.map((b, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-amber-100 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-2xl font-extrabold text-stone-900">₹{p.price}</span>
                      <span className="text-xs text-stone-400 line-through">₹{p.originalPrice}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700">
                      Save ₹{p.originalPrice - p.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(p)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-extrabold text-white shadow-md transition-all flex items-center gap-1.5 ${
                        addedId === p.id
                          ? 'bg-emerald-600'
                          : `bg-gradient-to-r ${meta.accent} hover:opacity-95`
                      }`}
                    >
                      {addedId === p.id ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                      <span>{addedId === p.id ? 'Added!' : 'Add'}</span>
                    </button>
                    <Link
                      href={`/products/${p.slug}`}
                      className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors"
                      title="Inspect Product"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
