'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import type { Product as StoreProduct } from '@/lib/types';
import { gsap, useGSAP } from '@/lib/gsap';
import {
  Flame,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  ShoppingBag,
  Check,
  ArrowRight,
  ShieldCheck,
  Award,
  Layers,
  Droplets,
  Heart,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

type VideoMode = 'havan' | 'skin' | 'grind' | 'unbox';

interface VideoSceneConfig {
  id: VideoMode;
  tag: string;
  badge: string;
  headline: string;
  tagline: string;
  verse: string;
  verseMeaning: string;
  description: string;
  scienceNote: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  price: number;
  originalPrice: number;
  themeColor: string;
  ctaText: string;
  steps: string[];
}

const scenes: Record<VideoMode, VideoSceneConfig> = {
  havan: {
    id: 'havan',
    tag: 'AGNI SAMIDHA • SACRED FIRE OFFERING',
    badge: 'PURIFYING HAVAN RITUAL',
    headline: 'Sacred Sandalwood Sticks Offered in Agni',
    tagline: 'When genuine Mysore heartwood meets the sacred flame, divine vibrations awaken.',
    verse: 'ॐ अग्नये स्वाहा । इदम् अग्नये इदम् न मम ॥',
    verseMeaning:
      '“Unto the sacred fire we offer pure Chandan heartwood. May it dispel all darkness and purify the atmosphere.”',
    description:
      'In Vedic Yajna traditions, raw Mysore Sandalwood sticks (*Chandan Lakdi*) are the supreme Samidha wood. As the stick gently burns in the holy Agni, its dense native santalols release a white, deeply aromatic, non-toxic smoke that neutralizes airborne pathogens, dispels stagnant negative energies, and instills meditative tranquility throughout the space.',
    scienceNote:
      'Scientific studies show pure burning Santalum album smoke contains natural airborne bactericidal santalols that reduce room bacterial load by over 60% without emitting toxic soot.',
    productId: 'gg-02',
    productSlug: 'royal-mysore-sandalwood-sticks',
    productName: 'Royal Mysore Sandalwood Sticks Bundle (Chandan Lakdi)',
    productImage: '/images/products/chandan-sticks.jpg',
    price: 749,
    originalPrice: 899,
    themeColor: 'from-amber-600 via-orange-500 to-red-600',
    ctaText: 'Get Chandan Sticks for Havan & Puja',
    steps: [
      'Handpicked mature heartwood branch cuts aged 25+ years',
      'Placed into Agni Kund alongside A2 Desi Cow Ghee and sacred resins',
      'Burns with gentle golden flame and divine lingering sacred aroma',
    ],
  },
  skin: {
    id: 'skin',
    tag: 'TWACHYAM LEPAM • DERMAL RADIANCE',
    badge: 'AYURVEDIC SKINCARE RITUAL',
    headline: 'Pure Cold-Milled Chandan Powder for Radiant Skin',
    tagline: 'Quenches inflammatory heat, dissolves pigmentation, and bestows a golden bridal glow.',
    verse: 'चन्दनं शीतलं रूक्षं तिक्तं पित्तकफापहम् । दाहपित्तप्रशमनं वर्ण्यं दुर्गन्धनाशनम् ॥',
    verseMeaning:
      '“Chandan is naturally cooling, soothes internal heat, purifies the complexion, and imparts an ethereal golden luster.” — Charaka Samhita',
    description:
      'Green Gold Organics Chandan Powder is stone-ground at low friction temperatures from pure Mysore heartwood. Packed in our airtight Kraft pouch with aroma-lock seal, it transforms with a few drops of rose hydrosol or chilled milk into a velvet cooling lepam. It targets stubborn sun tan, acne scars, open pores, and hyperpigmentation while wrapping the skin in calming luxury.',
    scienceNote:
      'High concentrations of alpha-santalol inhibit tyrosinase activity to fade melanin clusters, while its sesquiterpenes actively suppress pro-inflammatory skin cytokines.',
    productId: 'gg-01',
    productSlug: 'pure-chandan-powder',
    productName: 'Green Gold Organics 100% Pure Chandan Powder',
    productImage: '/images/products/chandan-pouch.jpg',
    price: 399,
    originalPrice: 499,
    themeColor: 'from-gold-400 via-amber-300 to-yellow-500',
    ctaText: 'Get Pure Chandan Powder Pouch',
    steps: [
      'Take 1 teaspoon from our Kraft pouch with hermetic ziplock',
      'Blend with Kannauj Rose Hydrosol or raw milk into a golden paste',
      'Apply to face or Ajna Chakra for instant cooling tranquility and glow',
    ],
  },
  grind: {
    id: 'grind',
    tag: 'SAHANA GHARSANA • LIVE STONE GRINDING',
    badge: 'ANCIENT EXTRACTION METHOD',
    headline: 'The Art of Rubbing Fresh Chandan on Natural Stone',
    tagline: 'Zero preservatives. 100% fresh, live bio-active cooling paste ground by your own hands.',
    verse: 'शिलायां जलमिश्रितं घृष्ट्वा चन्दनं लेपनं शुभम् ॥',
    verseMeaning:
      '“Grating the sacred wood stick on stone with pure water yields the auspicious divine lepa.”',
    description:
      'Nothing matches the freshness of rubbing a genuine sandalwood stick on a volcanic stone Sahana. The natural crystalline micro-texture grates the heartwood fibers smoothly without heat, emulsifying pure essential oils directly into the water drops to form a silky, golden-brown paste within 90 seconds.',
    scienceNote:
      'Freshly grated paste preserves volatile top notes that commercial bottled creams lose through heat pasteurization and chemical preservative stabilizers.',
    productId: 'gg-07',
    productSlug: 'natural-stone-sahana-rubbing-slab',
    productName: 'Handcrafted Natural Stone Sahana Slab',
    productImage: '/images/products/chandan-sticks.jpg',
    price: 399,
    originalPrice: 499,
    themeColor: 'from-emerald-600 via-teal-500 to-emerald-700',
    ctaText: 'Get Natural Stone Sahana Slab',
    steps: [
      'Sprinkle 5 drops of water or Kannauj Rosewater onto the stone slab',
      'Hold the Mysore stick upright and rub in steady circular motions',
      'Scoop the freshly emulsified aromatic paste from the outer reservoir moat',
    ],
  },
  unbox: {
    id: 'unbox',
    tag: 'RAJAKEEYA PETIKA • ROYAL SLIDING DRAWER',
    badge: 'LUXURY COLLECTOR EDITION',
    headline: 'The Sliding Drawer Reveal Experience',
    tagline: 'High-gloss noir, hot-stamped gold foil calligraphy, and a satin ribbon pull.',
    verse: 'सत्यं शिवं सुन्दरम् — श्रेष्ठं चन्दनं राजयोग्यम् ॥',
    verseMeaning:
      '“True, Auspicious, Beautiful — The supreme sandalwood fit for royalty and sacred ceremonies.”',
    description:
      'Crafted for weddings, corporate royalty, and connoisseurs. Pull the black grosgrain satin ribbon to slide open the velvet-lined tray revealing handpicked mature Sandalwood sticks, our 50g Kraft powder pouch, a carved stone rubbing slab, and Kannauj rose hydrosol. An unforgettable tactile unboxing experience.',
    scienceNote:
      'The rigid 1200 GSM card structure with light-blocking black barrier shields the essential oils inside from oxidative environmental degradation.',
    productId: 'gg-03',
    productSlug: 'luxury-sandalwood-drawer-gift-box',
    productName: 'Green Gold Organics Luxury Sandalwood Drawer Edition',
    productImage: '/images/products/chandan-box.jpg',
    price: 1499,
    originalPrice: 1899,
    themeColor: 'from-gold-500 via-amber-400 to-yellow-600',
    ctaText: 'Order Collector’s Drawer Edition',
    steps: [
      'Gently pull the satin ribbon to glide open the rigid drawer box',
      'Inspect the velvet-lined compartments containing the 4-part ritual suite',
      'Includes individual certificate of origin and batch purity verification',
    ],
  },
};

export default function VedicMarketingVideoExperience({ products }: { products: StoreProduct[] }) {
  const { addItem } = useCart();
  const [activeMode, setActiveMode] = useState<VideoMode>('havan');
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [added, setAdded] = useState(false);
  const [interactiveOfferingActive, setInteractiveOfferingActive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const videoStageImageRef = useRef<HTMLDivElement>(null);
  const infoPanelRef = useRef<HTMLDivElement>(null);
  const isFirstMode = useRef(true);
  const activeConfig = scenes[activeMode];
  const targetProduct = products.find((p) => p.id === activeConfig.productId);

  // GSAP ScrollTrigger entrance
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.vedic-video-header', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
      gsap.from('.vedic-video-stage', {
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.vedic-video-grid',
          start: 'top 82%',
          once: true,
        },
      });
      gsap.from('.vedic-video-panel', {
        x: 30,
        opacity: 0,
        duration: 0.9,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.vedic-video-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  // GSAP Mode Switch transition
  useGSAP(
    () => {
      if (isFirstMode.current) {
        isFirstMode.current = false;
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (videoStageImageRef.current) {
        gsap.fromTo(
          videoStageImageRef.current,
          { scale: 1.06, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 0.75, ease: 'power2.out', clearProps: 'transform,opacity' },
        );
      }
      if (infoPanelRef.current) {
        gsap.fromTo(
          infoPanelRef.current.children,
          { y: 12, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [activeMode] },
  );

  // Video progress timer loop (lightweight interval instead of 60fps setState)
  useEffect(() => {
    if (!isPlaying) return;
    const duration = 8000;
    const start = performance.now();
    const timer = setInterval(() => {
      const elapsed = (performance.now() - start) % duration;
      setProgress((elapsed / duration) * 100);
    }, 100);

    return () => clearInterval(timer);
  }, [isPlaying, activeMode]);

  // Lightweight Particle Engine (pauses when off-screen, zero shadowBlur overhead)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isVisible = true;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle definition
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      life: number;
      maxLife: number;
    }

    const particles: Particle[] = [];

    const spawnParticle = () => {
      if (activeMode === 'havan') {
        // Fire & Smoke sparks rising from bottom-center
        const isSmoke = Math.random() > 0.45;
        const colors = isSmoke
          ? ['rgba(255, 255, 255,', 'rgba(235, 225, 210,', 'rgba(210, 190, 160,']
          : ['rgba(255, 100, 20,', 'rgba(255, 180, 40,', 'rgba(255, 220, 80,'];
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];
        const spread = (Math.random() - 0.5) * (width * 0.4);

        particles.push({
          x: width * 0.5 + spread,
          y: height - 10 + Math.random() * 20,
          vx: (Math.random() - 0.5) * 1.5,
          vy: isSmoke ? -(Math.random() * 1.8 + 0.8) : -(Math.random() * 3.5 + 2.0),
          size: isSmoke ? Math.random() * 14 + 6 : Math.random() * 3.5 + 1.2,
          color: chosenColor,
          alpha: isSmoke ? 0.25 : 0.9,
          life: 0,
          maxLife: isSmoke ? 160 : 70,
        });
      } else if (activeMode === 'skin') {
        // Golden glowing shimmer floating gently across
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -(Math.random() * 0.8 + 0.2),
          size: Math.random() * 3.5 + 1.0,
          color: 'rgba(238, 209, 120,',
          alpha: Math.random() * 0.7 + 0.3,
          life: 0,
          maxLife: 120,
        });
      } else {
        // Stone grinding / Luxury sparkles
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          size: Math.random() * 2.5 + 0.8,
          color: 'rgba(212, 175, 55,',
          alpha: Math.random() * 0.8 + 0.2,
          life: 0,
          maxLife: 90,
        });
      }
    };

    let animId = 0;

    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      // Spawn new particles (lightweight cap)
      if (particles.length < 32 && Math.random() > 0.2) {
        spawnParticle();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const progressLife = p.life / p.maxLife;
        const currentAlpha = Math.max(0, p.alpha * (1 - progressLife));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + progressLife * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${currentAlpha})`;
        ctx.fill();

        if (p.life >= p.maxLife || p.y < -30) {
          particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(render);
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
      cancelAnimationFrame(animId);
    };
  }, [activeMode]);

  const handleAddToCart = () => {
    if (targetProduct) {
      addItem(targetProduct, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const triggerOfferingAnimation = () => {
    setInteractiveOfferingActive(true);
    setTimeout(() => setInteractiveOfferingActive(false), 2500);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-20 bg-gradient-to-b from-[#fbf8f0] via-[#f7f2e6] to-[#ede4d4] text-stone-900 border-y border-amber-900/10 overflow-hidden shadow-sm"
    >
      {/* Dynamic ambient lighting according to current mode */}
      <div
        className={`absolute -top-32 left-1/3 w-[650px] h-[650px] rounded-full blur-[160px] pointer-events-none transition-all duration-1000 ${
          activeMode === 'havan'
            ? 'bg-amber-400/20'
            : activeMode === 'skin'
              ? 'bg-amber-300/20'
              : activeMode === 'grind'
                ? 'bg-emerald-400/15'
                : 'bg-amber-500/20'
        }`}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="vedic-video-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#e6dac3]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fcfbf7] border border-[#d8c7a3] text-[#16271b] text-xs font-bold tracking-wider uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#9a7220]" />
              <span>THE DUAL SACRED ESSENCE OF MYSORE SANDALWOOD</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#16271b] tracking-tight leading-[1.15]">
              Fire in Agni for Havan •{' '}
              <span className="italic text-[#9a7220]">Gold on Skin for Radiance</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4a574d] leading-relaxed">
              Explore how authentic Sandalwood serves two eternal purposes: pure sticks offered in sacred
              Yajna flames to purify the universe, and stone-milled powder applied to the skin for celestial
              cooling and golden glow.
            </p>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 bg-[#fcfbf7]/95 p-1.5 rounded-2xl border border-[#d8c7a3] shadow-sm backdrop-blur-md w-full lg:w-auto">
            <button
              onClick={() => {
                setActiveMode('havan');
                setProgress(0);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeMode === 'havan'
                  ? 'bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/40 shadow-sm'
                  : 'text-[#4a574d] hover:text-[#16271b] hover:bg-[#f7f2e8]'
              }`}
            >
              <Flame
                className={`w-4 h-4 ${activeMode === 'havan' ? 'text-[#c89b3c]' : 'text-[#8f6a1e]'}`}
              />
              <span>Agni Havan (Fire)</span>
            </button>

            <button
              onClick={() => {
                setActiveMode('skin');
                setProgress(0);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeMode === 'skin'
                  ? 'bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/40 shadow-sm'
                  : 'text-[#4a574d] hover:text-[#16271b] hover:bg-[#f7f2e8]'
              }`}
            >
              <Sparkles
                className={`w-4 h-4 ${activeMode === 'skin' ? 'text-[#c89b3c]' : 'text-[#8f6a1e]'}`}
              />
              <span>Skin Glow (Face Lepam)</span>
            </button>

            <button
              onClick={() => {
                setActiveMode('grind');
                setProgress(0);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeMode === 'grind'
                  ? 'bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/40 shadow-sm'
                  : 'text-[#4a574d] hover:text-[#16271b] hover:bg-[#f7f2e8]'
              }`}
            >
              <Droplets
                className={`w-4 h-4 ${activeMode === 'grind' ? 'text-[#c89b3c]' : 'text-[#8f6a1e]'}`}
              />
              <span>Stone Grinding</span>
            </button>

            <button
              onClick={() => {
                setActiveMode('unbox');
                setProgress(0);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                activeMode === 'unbox'
                  ? 'bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/40 shadow-sm'
                  : 'text-[#4a574d] hover:text-[#16271b] hover:bg-[#f7f2e8]'
              }`}
            >
              <Layers
                className={`w-4 h-4 ${activeMode === 'unbox' ? 'text-[#c89b3c]' : 'text-[#8f6a1e]'}`}
              />
              <span>Luxury Drawer Box</span>
            </button>
          </div>
        </div>

        {/* Video Canvas Stage Grid */}
        <div className="vedic-video-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive Cinema Stage with Live Physics & Product Imagery */}
          <div className="vedic-video-stage lg:col-span-7">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-gradient-to-br from-amber-50 to-stone-100 group">
              {/* Product Background Image */}
              <div ref={videoStageImageRef} className="relative w-full h-full">
                <Image
                  src={activeConfig.productImage}
                  alt={activeConfig.headline}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transform group-hover:scale-105 transition-transform duration-1000"
                  priority
                />

                {/* Mode Overlay Filter */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-colors duration-1000 ${
                    activeMode === 'havan'
                      ? 'bg-gradient-to-t from-stone-950/80 via-orange-950/20 to-black/20'
                      : activeMode === 'skin'
                        ? 'bg-gradient-to-t from-stone-950/80 via-amber-950/20 to-black/20'
                        : activeMode === 'grind'
                          ? 'bg-gradient-to-t from-stone-950/80 via-emerald-950/20 to-black/20'
                          : 'bg-gradient-to-t from-stone-950/80 via-black/20 to-black/30'
                  }`}
                />
              </div>

              {/* Interactive Canvas Overlay for Fire Sparks / Smoke / Glow */}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

              {/* Interactive Offering Animation Flash */}
              {interactiveOfferingActive && (
                <div className="absolute inset-0 z-30 flex items-center justify-center bg-orange-600/30 backdrop-blur-xs animate-fadeIn">
                  <div className="p-6 rounded-2xl bg-white/95 border-2 border-amber-500 text-center space-y-2 shadow-2xl">
                    <Flame className="w-10 h-10 text-orange-600 mx-auto animate-bounce" />
                    <p className="font-serif text-lg font-bold text-stone-900">स्वाहा ! इदम् अग्नये इदम् न मम</p>
                    <p className="text-xs text-amber-800 font-semibold">
                      Sandalwood offered to Agni • Sacred aroma dispersing
                    </p>
                  </div>
                </div>
              )}

              {/* Top Video Header Tag & Quality Badge */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
                <span className="px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest uppercase bg-white/95 text-stone-900 border border-amber-300/80 shadow-md flex items-center gap-1.5 backdrop-blur-md">
                  {activeMode === 'havan' ? (
                    <Flame className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin" />
                  )}
                  {activeConfig.badge}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/95 text-amber-900 border border-amber-300 shadow-sm">
                    4K CINEMATIC
                  </span>
                  <div className="w-10 h-10 rounded-full bg-stone-950 border-2 border-amber-400 p-0.5 overflow-hidden shadow-md">
                    <Image
                      src="/images/brand/logo.png"
                      alt="Green Gold Logo"
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Video Playbar Controls */}
              <div className="absolute bottom-0 inset-x-0 p-5 z-20 bg-gradient-to-t from-stone-950 via-stone-950/85 to-transparent text-white">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 transition-colors shadow-md"
                      title={isPlaying ? 'Pause Marketing Video' : 'Play Video'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <span className="text-xs font-mono text-stone-200 hidden sm:inline-block">
                      {activeMode === 'havan'
                        ? '🔥 Fire Embers Active'
                        : activeMode === 'skin'
                          ? '✨ Golden Shimmer Active'
                          : '🪨 Grinding Action Active'}
                    </span>
                  </div>

                  {/* Interactive Button for Havan or Skin Test */}
                  {activeMode === 'havan' ? (
                    <button
                      onClick={triggerOfferingAnimation}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold shadow-lg transition-transform hover:scale-105 flex items-center gap-1.5"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Offer Stick to Agni</span>
                    </button>
                  ) : (
                    <span className="text-xs font-serif font-bold text-amber-300 italic">
                      Green Gold Organics Sanctuary
                    </span>
                  )}
                </div>

                {/* Video Scrubber Line */}
                <div className="relative w-full h-1.5 bg-stone-900/60 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      activeMode === 'havan'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-400'
                        : 'bg-gradient-to-r from-amber-400 to-yellow-300'
                    } transition-all duration-100 ease-linear`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Video Subtitle & Sanskrit Chants */}
            <div className="mt-4 p-4 rounded-2xl bg-white/95 border border-amber-200/90 shadow-sm space-y-1.5">
              <p className="font-serif text-sm font-bold text-amber-900 text-center sm:text-left">
                {activeConfig.verse}
              </p>
              <p className="text-xs text-stone-600 italic text-center sm:text-left">
                {activeConfig.verseMeaning}
              </p>
            </div>
          </div>

          {/* Right Column: Narrative, Scientific Purity, and 1-Click Purchase */}
          <div
            ref={infoPanelRef}
            className="vedic-video-panel lg:col-span-5 bg-white/95 border border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-md space-y-6"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-amber-800 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                {activeConfig.tag}
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
                {activeConfig.headline}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {activeConfig.description}
              </p>
            </div>

            {/* Scientific Validation Note */}
            <div className="p-4 rounded-2xl bg-[#f7f2e8] border border-[#e6dac3] space-y-1">
              <p className="text-[11px] font-bold text-[#16271b] uppercase tracking-wide flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2f5b3a]" />
                Laboratory Purity Evidence
              </p>
              <p className="text-xs text-[#4a574d] leading-relaxed">{activeConfig.scienceNote}</p>
            </div>

            {/* Steps in Ritual */}
            <div className="space-y-2 border-t border-[#e6dac3] pt-4">
              {activeConfig.steps.map((st, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#16271b]">
                  <span className="w-5 h-5 rounded-full bg-[#f5ebd4] text-[#8f6a1e] font-bold border border-[#d8c7a3] flex items-center justify-center flex-shrink-0 font-mono text-[10px] mt-0.5">
                    {i + 1}
                  </span>
                  <span>{st}</span>
                </div>
              ))}
            </div>

            {/* Product Card & 1-Click Purchase */}
            <div className="pt-2">
              <div className="p-4 rounded-2xl bg-[#fcfbf7] border border-[#d8c7a3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#e6dac3] flex-shrink-0 bg-[#f7f2e8]">
                    <Image
                      src={activeConfig.productImage}
                      alt={activeConfig.productName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#16271b] line-clamp-1">
                      {activeConfig.productName}
                    </h4>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-base font-bold text-[#16271b]">₹{activeConfig.price}</span>
                      <span className="text-xs text-stone-400 line-through">
                        ₹{activeConfig.originalPrice}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center gap-2 flex-shrink-0 ${
                    added
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Basket</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
