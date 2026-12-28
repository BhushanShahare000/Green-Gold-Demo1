'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import type { Product as StoreProduct } from '@/lib/types';
import { gsap, useGSAP } from '@/lib/gsap';
import {
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Check,
  Play,
  Pause,
  Award,
  ShieldCheck,
  Leaf,
} from 'lucide-react';

interface Scene {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  price: number;
  originalPrice: number;
  productSlug: string;
  productId: string;
  description: string;
  highlights: string[];
}

const scenes: Scene[] = [
  {
    id: 'box',
    title: 'Luxury Sandalwood Drawer Edition',
    subtitle: 'The Royal Collector’s Slide-Out Gift Box',
    badge: 'LUXURY PACKAGING • COLLECTOR CHOICE',
    image: '/images/products/chandan-box.jpg',
    price: 1499,
    originalPrice: 1899,
    productSlug: 'luxury-sandalwood-drawer-gift-box',
    productId: 'gg-03',
    description:
      'Rigid obsidian black slide-out box stamped with reflective gold foil. Includes mature sandalwood sticks, pure powder pouch, stone rubbing slab, and Kannauj rosewater.',
    highlights: [
      'Bespoke Sliding Drawer with Ribbon Pull',
      'Complete 4-Piece Sacred Ritual Suite',
      'Karnataka Forest Origin Certificate',
    ],
  },
  {
    id: 'sticks',
    title: 'Royal Mysore Sandalwood Sticks',
    subtitle: '100% Genuine Matured Heartwood Bundle (Chandan Lakdi)',
    badge: 'AUTHENTIC HEARTWOOD • AGED 25+ YRS',
    image: '/images/products/chandan-sticks.jpg',
    price: 749,
    originalPrice: 899,
    productSlug: 'royal-mysore-sandalwood-sticks',
    productId: 'gg-02',
    description:
      'Dense, oil-rich sandalwood logs tied in artisanal bundles. Hand-cut from aged Santalum album core branches for daily rubbing on stone slab to yield fresh aromatic paste.',
    highlights: [
      'Natural High Essential Oil Density',
      'Zero Chemical Wax or Perfume Sprays',
      'Sacred Cooling Lepam for Ajna Chakra',
    ],
  },
  {
    id: 'pouch',
    title: 'Pure Mysore Chandan Powder',
    subtitle: 'Hermetic Eco-Kraft Pouch with Freshness Window',
    badge: 'ECO KRAFT POUCH • COLD PULVERIZED',
    image: '/images/products/chandan-pouch.jpg',
    price: 399,
    originalPrice: 499,
    productSlug: 'pure-chandan-powder',
    productId: 'gg-01',
    description:
      'Stone-ground at low temperatures to preserve volatile alpha-santalol oils. Packaged in our signature Kraft zipper pouch with viewing window to ensure farm-fresh sacred aroma.',
    highlights: [
      'Single-Origin Mysore Sandalwood Heartwood',
      'Resealable Airtight Ziplock Barrier',
      'Sublime Skin Brightening & Sun Tan Relief',
    ],
  },
];

export default function CreativeHeroShowcase({ products }: { products: StoreProduct[] }) {
  const { addItem } = useCart();
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [added, setAdded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const stageCardRef = useRef<HTMLDivElement>(null);
  const stageImageRef = useRef<HTMLDivElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const currentScene = scenes[activeSceneIndex];
  const targetProduct = products.find((p) => p.id === currentScene.productId);

  // GSAP Hero entrance choreography + floating seal + 3D mouse tilt
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-top-bar', { y: -18, opacity: 0, duration: 0.65 })
        .from('.hero-stage', { scale: 0.94, y: 24, opacity: 0, duration: 0.95 }, '-=0.4')
        .from(
          '.hero-word-inner',
          {
            yPercent: 115,
            rotateZ: 2.5,
            opacity: 0,
            stagger: 0.055,
            duration: 0.9,
            clearProps: 'transform,opacity',
          },
          '-=0.7',
        )
        .from(
          '.hero-stagger',
          { y: 22, opacity: 0, stagger: 0.08, duration: 0.75, clearProps: 'transform,opacity' },
          '-=0.55',
        );

      gsap.to('.hero-seal-float', {
        y: -6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Multi-layer GSAP scroll-scrubbed parallax in hero
      gsap.to('.hero-glow-1', {
        y: 90,
        x: -30,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-glow-2', {
        y: -80,
        x: 30,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-stage', {
        y: 28,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
    },
    { scope: heroRef },
  );

  // 3D interactive tilt on hero stage
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = stageCardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: relX * 6,
      rotateX: -relY * 5,
      transformPerspective: 1000,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  const handleStageMouseLeave = () => {
    if (!stageCardRef.current) return;
    gsap.to(stageCardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  // GSAP Scene crossfade & kinetic highlight transition
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (stageImageRef.current) {
        gsap.fromTo(
          stageImageRef.current,
          { scale: 1.07, opacity: 0.65 },
          { scale: 1, opacity: 1, duration: 0.85, ease: 'power2.out', clearProps: 'transform,opacity' },
        );
      }
      if (narrativeRef.current) {
        gsap.fromTo(
          narrativeRef.current.querySelectorAll('.hero-scene-anim'),
          { y: 12, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        );
      }
    },
    { scope: heroRef, dependencies: [activeSceneIndex] },
  );

  // Auto slide loop for cinematic video/GIF sensation
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % scenes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Canvas floating gold particles (pauses when off-screen, lightweight 20 particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      pulse: number;
    }> = [];

    for (let i = 0; i < 20; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.9,
        speedY: -(Math.random() * 0.35 + 0.15),
        speedX: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.45 + 0.2,
        pulse: Math.random() * 0.05,
      });
    }

    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(p.pulse) * 0.01;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 155, 60, ${Math.max(0.12, Math.min(0.6, p.opacity))})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible) {
          render();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    render();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleAddToCart = () => {
    if (targetProduct) {
      addItem(targetProduct, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    }
  };

  return (
    <div
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#fcfbf7] via-[#f7f2e8] to-[#f1e9da] text-[#16271b] border-b border-[#d8c7a3]/40"
    >
      {/* Background canvas for golden essence particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-60"
      />

      {/* Atmospheric radial sunlight glow */}
      <div className="hero-glow-1 absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#c89b3c]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="hero-glow-2 absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#2a4732]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-14 sm:pb-20">
        {/* Top Header Tag */}
        <div className="hero-top-bar flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#d8c7a3] text-[#16271b] text-[11px] font-bold tracking-widest uppercase shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#c89b3c]" />
            <span>SACRED MYSORE CHANDAN • ETHICAL FOREST BOTANICALS</span>
          </div>

          {/* Cinematic Interactive Controls */}
          <div className="flex items-center gap-2 bg-white/90 p-1.5 rounded-xl border border-[#dfd1b5] shadow-xs backdrop-blur-md">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-lg text-[#16271b] hover:text-[#9a7220] hover:bg-[#f7f2e8] transition-colors"
              title={isPlaying ? 'Pause Showcase' : 'Play Showcase'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <span className="text-[11px] font-mono text-[#7c5b18] font-semibold px-2 border-l border-[#e6dac3]">
              0{activeSceneIndex + 1} / 03
            </span>
          </div>
        </div>

        {/* Main Grid: Left Cinematic Media Window & Right Detail Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Cinematic Visual Stage with Real Photos */}
          <div className="hero-stage lg:col-span-7">
            <div
              ref={stageCardRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-3xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-gradient-to-br from-amber-50 to-stone-100 group will-change-transform"
            >
              {/* Image Transition */}
              <div ref={stageImageRef} className="relative w-full h-full">
                <Image
                  src={currentScene.image}
                  alt={currentScene.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transform scale-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                  priority
                />
                {/* Vignette Overlay for Crisp Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-900/10 pointer-events-none" />
              </div>

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest uppercase bg-white/95 text-amber-950 border border-amber-300/90 backdrop-blur-md shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  {currentScene.badge}
                </span>
              </div>

              {/* Floating Monogram Watermark */}
              <div className="hero-seal-float absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-stone-950 border-2 border-amber-400/70 p-0.5 overflow-hidden shadow-lg">
                <Image
                  src="/images/brand/logo.png"
                  alt="Green Gold Seal"
                  width={44}
                  height={44}
                  className="object-cover"
                />
              </div>

              {/* Bottom Video/GIF Info Bar */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-20 bg-gradient-to-t from-stone-950 via-stone-950/85 to-transparent text-white">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono tracking-wider text-amber-300 uppercase font-semibold">
                      Green Gold Botanical Creation
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
                      {currentScene.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xl sm:text-2xl font-extrabold text-amber-300">
                      ₹{currentScene.price}
                    </span>
                    <span className="block text-xs text-stone-300 line-through">
                      ₹{currentScene.originalPrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live progress indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-stone-900/50">
                <div
                  key={activeSceneIndex}
                  className={`h-full bg-gradient-to-r from-amber-500 to-amber-400 ${
                    isPlaying ? 'w-full transition-all duration-[6000ms] ease-linear' : 'w-full'
                  }`}
                />
              </div>
            </div>

            {/* Scene Selector Thumbnails (3 Core Real Products) */}
            <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
              {scenes.map((scene, idx) => {
                const isActive = idx === activeSceneIndex;
                return (
                  <button
                    key={scene.id}
                    onClick={() => {
                      setActiveSceneIndex(idx);
                      setIsPlaying(false);
                    }}
                    className={`relative p-2 sm:p-3 rounded-2xl border text-left transition-all duration-300 flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 overflow-hidden ${
                      isActive
                        ? 'bg-white border-2 border-[#c89b3c] ring-2 ring-[#c89b3c]/25 shadow-lg text-[#16271b]'
                        : 'bg-white/75 border border-[#e3d7be] hover:bg-white text-[#4a574d] shadow-sm opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-[#e6dac3] bg-[#f7f2e8]">
                      <Image src={scene.image} alt={scene.title} fill className="object-cover" />
                    </div>
                    <div className="min-w-0 hidden sm:block">
                      <p className="text-[10px] font-bold text-amber-800 tracking-wider uppercase truncate">
                        {scene.id === 'box' ? 'Drawer Box' : scene.id === 'sticks' ? 'Sticks' : 'Powder'}
                      </p>
                      <p className="text-xs font-semibold text-stone-900 truncate">{scene.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Narrative, Sacred Attributes & 1-Click Buy */}
          <div ref={narrativeRef} className="lg:col-span-5 space-y-6">
            <div className="hero-stagger space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#8f6a1e] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#c89b3c]" />
                Heritage Heartwood Craftsmanship
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#16271b] tracking-tight leading-[1.08]">
                {['Awaken', 'the', 'Sacred'].map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.24em]">
                    <span className="hero-word-inner inline-block">{w}</span>
                  </span>
                ))}
                {['Aroma', 'of', 'Chandan'].map((w, i) => (
                  <span key={`g-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.24em]">
                    <span className="hero-word-inner inline-block italic text-[#9a7220]">{w}</span>
                  </span>
                ))}
              </h1>
              <p className="hero-scene-anim text-sm sm:text-[15px] text-[#3d4d42] leading-relaxed">
                {currentScene.description}
              </p>
            </div>

            {/* Highlights List */}
            <div className="hero-stagger space-y-2 pt-1">
              {currentScene.highlights.map((item, i) => (
                <div
                  key={i}
                  className="hero-scene-anim flex items-center gap-2.5 text-xs text-[#223327] bg-white/90 border border-[#e3d7be] p-2.5 rounded-xl shadow-xs"
                >
                  <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] flex items-center justify-center flex-shrink-0 font-bold border border-[#d8c18b]">
                    ✓
                  </span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="hero-stagger pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-4 px-6 rounded-2xl font-bold text-sm tracking-wide shadow-lg transition-all duration-300 flex items-center justify-center gap-2.5 ${
                  added
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#16271b] hover:bg-[#1f3626] text-[#f5dfb0] border border-[#c89b3c]/50'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Basket!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                    <span>Add to Basket • ₹{currentScene.price}</span>
                  </>
                )}
              </button>

              <Link
                href={`/products/${currentScene.productSlug}`}
                className="py-4 px-6 rounded-2xl font-bold text-sm text-[#16271b] hover:text-[#7c5b18] bg-white hover:bg-[#faf6ee] border border-[#d8c7a3] shadow-xs transition-all flex items-center justify-center gap-2 group"
              >
                <span>Inspect Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#9a7220]" />
              </Link>
            </div>

            {/* Trust Badges Minimal */}
            <div className="hero-stagger pt-2 grid grid-cols-2 gap-3 text-left">
              <div className="p-3.5 rounded-2xl bg-white/90 border border-amber-200/90 shadow-sm">
                <p className="text-[11px] font-bold text-amber-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                  100% Mysore Origin
                </p>
                <p className="text-[10px] text-stone-600 mt-0.5">
                  Authentic *Santalum album* with zero adulteration.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 border border-amber-200/90 shadow-sm">
                <p className="text-[11px] font-bold text-amber-900 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  Ethically Harvested
                </p>
                <p className="text-[10px] text-stone-600 mt-0.5">
                  Government certified sustainably gathered timber.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
