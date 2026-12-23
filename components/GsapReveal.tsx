'use client';

import React, { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  delay?: number;
  duration?: number;
  distance?: number;
}

/**
 * Organic scroll-triggered reveal wrapper using GSAP + ScrollTrigger.
 */
export function GsapReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.9,
  distance = 36,
}: GsapRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const fromVars: gsap.TweenVars = {
        opacity: 0,
        duration,
        delay,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 86%',
          once: true,
        },
      };

      if (direction === 'up') fromVars.y = distance;
      else if (direction === 'down') fromVars.y = -distance;
      else if (direction === 'left') fromVars.x = distance;
      else if (direction === 'right') fromVars.x = -distance;
      else if (direction === 'scale') {
        fromVars.scale = 0.92;
        fromVars.y = 20;
      }

      gsap.from(containerRef.current, fromVars);
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface GsapStaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  y?: number;
}

/**
 * Staggers direct children into view smoothly on scroll for product & category grids.
 */
export function GsapStaggerGrid({
  children,
  className = '',
  stagger = 0.08,
  duration = 0.85,
  y = 36,
}: GsapStaggerGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = gridRef.current;
      if (!el || el.children.length === 0) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from(el.children, {
        opacity: 0,
        y,
        scale: 0.94,
        duration,
        stagger: { amount: Math.min(0.55, el.children.length * stagger), from: 'start' },
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Fixed top scroll-progress indicator scrubbed smoothly via GSAP ScrollTrigger.
 */
export function GsapScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!barRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-amber-950/10">
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 shadow-[0_0_10px_rgba(217,119,6,0.65)]"
      />
    </div>
  );
}

/**
 * Masked word-by-word kinetic heading reveal (signature Awwwards / GSAP showcase style).
 */
export function GsapSplitHeading({
  text,
  highlight,
  className = '',
  as: Tag = 'h2',
}: {
  text: string;
  highlight?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!headingRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const words = headingRef.current.querySelectorAll('.gsap-word-inner');
      gsap.from(words, {
        yPercent: 115,
        rotateZ: 2.5,
        opacity: 0,
        duration: 0.9,
        stagger: 0.045,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: headingRef }
  );

  const mainWords = text.split(' ').filter(Boolean);
  const highlightWords = highlight ? highlight.split(' ').filter(Boolean) : [];

  return (
    <Tag ref={headingRef} className={className}>
      {mainWords.map((word, idx) => (
        <span key={`m-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span className="gsap-word-inner inline-block will-change-transform">{word}</span>
        </span>
      ))}
      {highlightWords.map((word, idx) => (
        <span key={`h-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span className="gsap-word-inner inline-block will-change-transform text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Scroll-scrubbed vertical parallax container for product collage & botanical imagery.
 */
export function GsapParallax({
  children,
  className = '',
  speed = -28,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        ref.current,
        { y: -speed },
        {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Seamless infinite GSAP horizontal marquee ribbon.
 */
export function GsapMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const items = [
    '100% MYSORE SANTALUM ALBUM',
    'AGNI HAVAN SAMIDHA STICKS',
    'COLD-MILLED KRAFT POUCH',
    'ROYAL SLIDING DRAWER EDITION',
    'LAB-CERTIFIED ALPHA-SANTALOL',
    'ETHICALLY HARVESTED KARNATAKA HEARTWOOD',
    'ZERO SYNTHETIC FRAGRANCE',
  ];

  useGSAP(
    () => {
      if (!trackRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      // Keep ScrollTrigger positions synced after layout settles
      ScrollTrigger.refresh();
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => tweenRef.current?.timeScale(0.35)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
      className="relative overflow-hidden bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 text-amber-50 py-3 border-y border-amber-500/40 select-none shadow-sm"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((label, i) => (
              <div key={`${dup}-${i}`} className="flex items-center gap-6 px-6">
                <span className="text-[11px] font-bold tracking-[0.22em] uppercase whitespace-nowrap">
                  {label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
