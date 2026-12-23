'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Droplets } from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';

const steps = [
  {
    step: '01',
    title: 'Purify the Stone Sahana',
    subtitle: 'The Foundation',
    desc: 'Wipe your natural stone rubbing slab clean. Sprinkle 5-8 drops of chilled Kannauj Damascena Rose Hydrosol or pure raw milk onto the center.',
    tip: 'Avoid tap water with high chlorine to keep the natural santalol molecules unoxidized.',
  },
  {
    step: '02',
    title: 'Grasp the Mysore Heartwood Stick',
    subtitle: 'The Sacred Motion',
    desc: 'Hold your Green Gold Organics matured Sandalwood Stick upright. Begin slow, circular rubbing motions with steady, gentle downward pressure.',
    tip: 'Within 60 seconds, friction releases volatile essential oils into a creamy, golden-brown paste.',
  },
  {
    step: '03',
    title: 'Collect the Fresh Chandan Lepam',
    subtitle: 'Divine Essence',
    desc: 'Scoop the glistening, freshly rubbed paste directly from the slab’s reservoir moat using clean fingertips or a copper spatula.',
    tip: 'Freshly rubbed paste carries 10x higher bio-cooling activity than dry commercial pastes.',
  },
  {
    step: '04',
    title: 'Anoint Ajna Chakra & Face',
    subtitle: 'Awakening & Glow',
    desc: 'Apply gently to the brow center (Ajna Chakra) for profound mental calm and pineal cooling, or spread across the face for instant bridal luminescence.',
    tip: 'Let dry naturally for 15 minutes before rinsing with cool water.',
  },
];

export default function ChandanRitualGuide() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const detailCardRef = useRef<HTMLDivElement>(null);
  const isFirstStep = useRef(true);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.ritual-header', {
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
      gsap.from('.ritual-pillar', {
        y: 28,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ritual-pillars-grid',
          start: 'top 86%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (isFirstStep.current) {
        isFirstStep.current = false;
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (detailCardRef.current) {
        gsap.fromTo(
          detailCardRef.current,
          { y: 12, opacity: 0.5 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    },
    { scope: sectionRef, dependencies: [activeStep] }
  );

  return (
    <section ref={sectionRef} className="py-14 sm:py-20 bg-gradient-to-b from-[#fdfcf9] via-[#f8f3e7] to-[#f4ede0] text-stone-900 border-y border-amber-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="ritual-header text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>The Ancient Vedic Grinding Ritual</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            How to Rub Real Chandan on{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800">
              Stone Sahana
            </span>
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Follow the 5,000-year-old Ayurvedic ritual to extract fresh, therapeutic Sandalwood paste with maximum santalol potency.
          </p>
        </div>

        {/* 4 Step Interactive Carousel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Step Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((s, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={s.step}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-4 sm:p-5 rounded-2xl text-left border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'bg-white border-2 border-amber-500 shadow-lg ring-2 ring-amber-500/20 text-stone-900'
                      : 'bg-white/80 border border-amber-200/80 hover:bg-white text-stone-700 shadow-sm opacity-80 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`font-mono text-lg font-bold px-2.5 py-1 rounded-lg flex-shrink-0 ${
                      isActive ? 'bg-amber-600 text-white' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {s.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                      {s.subtitle}
                    </p>
                    <h4 className="font-serif text-base font-bold text-stone-900 mt-0.5">
                      {s.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Step Detailed View */}
          <div className="lg:col-span-7">
            <div ref={detailCardRef} className="relative rounded-3xl p-6 sm:p-8 bg-white/95 border-2 border-amber-300/80 shadow-xl overflow-hidden space-y-6">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                <div className="flex items-center gap-2 text-amber-900 text-xs font-bold tracking-wider uppercase">
                  <span>Step {steps[activeStep].step} of 04</span>
                  <span>•</span>
                  <span>{steps[activeStep].subtitle}</span>
                </div>
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  Ayurvedic Sacred Method
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {steps[activeStep].desc}
              </p>

              {/* Pro Tip Callout */}
              <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                    Master Grater’s Secret
                  </p>
                  <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                    {steps[activeStep].tip}
                  </p>
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/products/royal-mysore-sandalwood-sticks"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs tracking-wider uppercase shadow-md transition-all flex items-center gap-2"
                >
                  <span>Order Chandan Sticks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/products/natural-stone-sahana-rubbing-slab"
                  className="px-6 py-3 rounded-xl bg-white hover:bg-amber-50 text-stone-800 border border-amber-300 font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
                >
                  Order Stone Sahana
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars of Sandalwood Authenticity */}
        <div className="ritual-pillars-grid mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ritual-pillar p-6 rounded-2xl bg-white/90 border border-amber-200/90 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
              <Droplets className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-stone-900">
              The Water Sink Gravity Test
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Real mature Mysore heartwood is so dense with natural essential oils that it naturally sinks in fresh water, whereas fake or sapwood floats on the surface.
            </p>
          </div>

          <div className="ritual-pillar p-6 rounded-2xl bg-white/90 border border-amber-200/90 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
              <Flame className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-stone-900">
              Santalol Hot Flame Test
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              When a small shaving of pure Chandan is burned, it produces a clear white fragrant smoke with no acrid chemical plastic smell and leaves soft grey ash.
            </p>
          </div>

          <div className="ritual-pillar p-6 rounded-2xl bg-white/90 border border-amber-200/90 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-stone-900">
              Hermetic Kraft Seal
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Our Kraft pouches feature a multilayer moisture-barrier lining and airtight zip seal, protecting precious volatile aroma compounds from light and oxygen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
