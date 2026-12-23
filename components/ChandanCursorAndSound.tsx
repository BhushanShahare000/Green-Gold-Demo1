'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Zero-latency Chandan Stick cursor:
 * - Main stick tracks pointer with instant GPU translate3d (0ms lag).
 * - Subtle outer golden ring trails smoothly via gsap.quickTo.
 * - No React re-renders during mousemove.
 */
export default function ChandanCursorAndSound() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hasFinePointer = window.matchMedia('(any-pointer: fine)').matches;
    if (!hasFinePointer) return;

    const cursorEl = cursorRef.current;
    const trailEl = trailRef.current;
    const stickEl = stickRef.current;
    const auraEl = auraRef.current;
    const rippleEl = rippleRef.current;
    if (!cursorEl || !trailEl || !stickEl || !auraEl || !rippleEl) return;

    let visible = false;
    let wasHovering = false;

    const trailXTo = gsap.quickTo(trailEl, 'x', { duration: 0.12, ease: 'power2.out' });
    const trailYTo = gsap.quickTo(trailEl, 'y', { duration: 0.12, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      // Instant 0ms GPU positioning for the Chandan stick
      cursorEl.style.transform = `translate3d(${e.clientX - 5}px, ${e.clientY - 5}px, 0)`;

      if (!visible) {
        visible = true;
        document.documentElement.classList.add('chandan-cursor-active');
        cursorEl.style.opacity = '1';
        trailEl.style.opacity = '0.8';
        gsap.set(trailEl, { x: e.clientX, y: e.clientY, xPercent: -50, yPercent: -50 });
      }

      trailXTo(e.clientX);
      trailYTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const isHovering = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, label')
      );

      if (isHovering !== wasHovering) {
        wasHovering = isHovering;
        if (isHovering) {
          gsap.to(stickEl, { scale: 1.15, rotate: -20, duration: 0.16, ease: 'power2.out', overwrite: 'auto' });
          gsap.to(auraEl, { scale: 1.4, opacity: 1, duration: 0.16, overwrite: 'auto' });
          gsap.to(trailEl, { scale: 1.45, borderColor: '#d97706', duration: 0.16, overwrite: 'auto' });
        } else {
          gsap.to(stickEl, { scale: 1, rotate: -10, duration: 0.16, ease: 'power2.out', overwrite: 'auto' });
          gsap.to(auraEl, { scale: 0.9, opacity: 0.55, duration: 0.16, overwrite: 'auto' });
          gsap.to(trailEl, { scale: 1, borderColor: '#f59e0b', duration: 0.16, overwrite: 'auto' });
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      gsap.fromTo(
        stickEl,
        { rotate: -12, scale: 1 },
        { rotate: -30, scale: 0.88, duration: 0.07, yoyo: true, repeat: 1, ease: 'power2.out' }
      );

      gsap.set(rippleEl, {
        x: e.clientX,
        y: e.clientY,
        xPercent: -50,
        yPercent: -50,
        scale: 0.25,
        opacity: 0.9,
      });
      gsap.to(rippleEl, {
        scale: 2,
        opacity: 0,
        duration: 0.35,
        ease: 'power3.out',
      });
    };

    const handleMouseLeave = () => {
      visible = false;
      cursorEl.style.opacity = '0';
      trailEl.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.documentElement.classList.remove('chandan-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Subtle Trailing Ring */}
      <div
        ref={trailRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 z-[9997] w-5 h-5 rounded-full border border-amber-500/70 bg-amber-400/10 pointer-events-none select-none will-change-transform"
      />

      {/* Instant 0ms Chandan Stick Cursor */}
      <div
        ref={cursorRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none select-none will-change-transform"
      >
        <div
          ref={auraRef}
          className="absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-amber-400/60 blur-[4px]"
        />

        <div ref={stickRef} className="relative drop-shadow-[0_2px_5px_rgba(92,55,20,0.45)]">
          <svg
            width="24"
            height="24"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="7" cy="7" r="3.2" fill="#F59E0B" />
            <circle cx="7" cy="7" r="1.5" fill="#FEF3C7" />
            <path
              d="M8.5 8.5L32.5 32.5C33.8 33.8 33.6 35.9 32.1 36.9C30.8 37.8 29.0 37.6 27.9 36.4L5.6 11.4C4.9 10.6 5.0 9.4 5.8 8.7C6.6 8.0 7.7 7.9 8.5 8.5Z"
              fill="url(#chandanWoodGrad)"
              stroke="#4A2C13"
              strokeWidth="1.2"
            />
            <path
              d="M11 12L27 28M14 17.5L24.5 28.5"
              stroke="#F3D6A4"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <ellipse
              cx="8"
              cy="8"
              rx="2.8"
              ry="2.3"
              transform="rotate(-45 8 8)"
              fill="#FDE68A"
              stroke="#92400E"
              strokeWidth="0.9"
            />
            <defs>
              <linearGradient
                id="chandanWoodGrad"
                x1="6"
                y1="7"
                x2="32"
                y2="36"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ECC188" />
                <stop offset="45%" stopColor="#A46B39" />
                <stop offset="100%" stopColor="#5C381B" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Click Spark Ripple */}
      <div
        ref={rippleRef}
        className="fixed top-0 left-0 z-[9998] w-7 h-7 rounded-full border-2 border-amber-500 bg-amber-400/25 pointer-events-none opacity-0"
      />
    </>
  );
}
