import Link from 'next/link';
import Image from 'next/image';
import { sampleReviews } from '@/lib/data/products';
import { getStore } from '@/lib/db';
import { countedCategories } from '@/lib/contentStore';
export const dynamic = 'force-dynamic';
import ProductCard from '@/components/ProductCard';
import TrustBadges from '@/components/TrustBadges';
import NewsletterForm from '@/components/NewsletterForm';
import CreativeHeroShowcase from '@/components/CreativeHeroShowcase';
import ChandanRitualGuide from '@/components/ChandanRitualGuide';
import VedicMarketingVideoExperience from '@/components/VedicMarketingVideoExperience';
import ChandanDualityMarketing from '@/components/ChandanDualityMarketing';
import SacredBundleConversion from '@/components/SacredBundleConversion';
import ChandanParallaxStory from '@/components/ChandanParallaxStory';
import {
  GsapReveal,
  GsapStaggerGrid,
  GsapScrollProgress,
  GsapSplitHeading,
  GsapParallax,
  GsapMarquee,
} from '@/components/GsapReveal';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Star, Award } from 'lucide-react';

export default function HomePage() {
  const store = getStore();
  const products = store.products;
  const categories = countedCategories(store);
  const bestSellers = products.filter((p) => p.bestSeller || p.featured).slice(0, 8);

  return (
    <div className="space-y-12 sm:space-y-20 pb-20 bg-[#fcfbf7]">
      <GsapScrollProgress />

      {/* 1. CREATIVE VIDEO / GIF CINEMATIC HERO SHOWCASE */}
      <CreativeHeroShowcase products={products} />

      {/* GSAP INFINITE BOTANICAL MARQUEE */}
      <div className="-mt-12 sm:-mt-20">
        <GsapMarquee />
      </div>

      {/* 2. TRUST BADGES */}
      <TrustBadges />

      {/* 3. FEATURED E-COMMERCE BEST SELLERS (Immediate Product Visibility) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#f5ebd4] text-[#16271b] text-[11px] font-bold tracking-wider uppercase mb-1 border border-[#d8c7a3]">
              <Sparkles className="w-3 h-3 text-[#9a7220]" />
              PURE MYSORE CHANDAN
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#16271b]">
              Featured Chandan &amp; <span className="italic text-[#9a7220]">Herbal Creations</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4a574d] mt-1">
              Authentic Sandalwood powder pouches, genuine heartwood sticks, and luxury sliding drawer
              boxes.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16271b] hover:text-[#9a7220] group border-b border-[#c89b3c] pb-0.5 self-start md:self-auto"
          >
            <span>View All {products.length} Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </GsapReveal>

        <GsapStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </GsapStaggerGrid>
      </section>

      {/* 4. SIGNATURE PARALLAX SHOWCASE */}
      <ChandanParallaxStory products={products} />

      {/* 5. HIGH-CONVERSION RITUAL TRIO BUNDLE */}
      <SacredBundleConversion products={products} />

      {/* 6. VEDIC MARKETING VIDEO EXPERIENCE (Sticks in Fire for Havan vs. Powder for Skin Radiance) */}
      <VedicMarketingVideoExperience products={products} />

      {/* 7. CHANDAN DUALITY MARKETING (Twin Realms: Sacred Agni vs. Skin Glow) */}
      <ChandanDualityMarketing products={products} />

      {/* 8. CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8f6a1e]">
            SACRED BOTANICAL COLLECTIONS
          </span>
          <GsapSplitHeading
            text="Explore Green Gold"
            highlight="Organics"
            className="mt-1 font-serif text-2xl sm:text-4xl font-semibold text-[#16271b]"
          />
          <p className="mt-2 text-xs sm:text-sm text-[#4a574d]">
            From wild Mysore Sandalwood logs to single-origin Kraft herbal pouches and heirloom collector
            boxes.
          </p>
        </GsapReveal>

        <GsapStaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden bg-[#fcfbf7] border border-[#e6dac3] shadow-sm hover:shadow-lg hover:border-[#c89b3c] transition-all duration-300 text-center flex flex-col justify-between"
            >
              <div className="aspect-square overflow-hidden bg-[#f7f2e8] relative">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 17vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-3 bg-[#fcfbf7] border-t border-[#e6dac3]">
                <h3 className="font-serif text-xs font-bold text-[#16271b] group-hover:text-[#9a7220] transition-colors truncate">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-[#5c685e] font-medium">{cat.itemCount} Items</span>
              </div>
            </Link>
          ))}
        </GsapStaggerGrid>
      </section>

      {/* 7. VEDIC CHANDAN RITUAL GUIDE (The 4-Step Stone Grinding Method) */}
      <ChandanRitualGuide />

      {/* 8. BRAND STORY & PACKAGING HERITAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal
          direction="scale"
          className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-100/50 text-stone-900 border-2 border-amber-300 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-bold shadow-sm">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>Green Gold Organics Heritage</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 leading-tight">
                Honoring the Sacred Spirit of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800">
                  Indian Sandalwood
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Known in Sanskrit as <em>Chandana</em> and revered in the Rig Veda as the coolest and most
                sublime of all sacred woods, genuine Mysore Sandalwood (*Santalum album*) is nature’s rare
                treasure. At <strong>Green Gold Organics</strong>, we protect this sacred botanical by
                partnering with state-permitted, ethically regenerated forest reserves in Karnataka.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs text-stone-800 bg-white/90 p-3 rounded-xl border border-amber-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>25+ Year Old Heartwood:</strong> We never harvest premature sapwood. Only dense
                    heartwood with &gt;90% natural santalol oil is selected.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-xs text-stone-800 bg-white/90 p-3 rounded-xl border border-amber-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Eco-Kraft Barrier Packaging:</strong> Our Kraft paper pouches prevent UV photon
                    degradation, ensuring the sacred aroma remains fresh for years.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-xs text-stone-800 bg-white/90 p-3 rounded-xl border border-amber-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Luxury Presentation:</strong> The Collector’s Drawer Box is crafted with glossy
                    obsidian card and hot-stamped gold foil for unforgettable gifting.
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  Read Our Heritage Story
                </Link>
                <Link
                  href="/products/luxury-sandalwood-drawer-gift-box"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-amber-50 text-stone-800 border border-amber-300 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  Explore Gift Drawer Edition
                </Link>
              </div>
            </div>

            {/* Right Images (The User's Real Photos in Collage with GSAP Scrubbed Parallax) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <GsapParallax speed={-14}>
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-300 shadow-xl group aspect-square bg-stone-100">
                    <Image
                      src="/images/products/chandan-pouch.jpg"
                      alt="Green Gold Organics Chandan Pouch"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-[10px] text-amber-950 font-bold px-2.5 py-0.5 rounded border border-amber-300 shadow-sm">
                      Kraft Pouch
                    </span>
                  </div>
                </GsapParallax>
                <GsapParallax speed={16}>
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-300 shadow-xl group aspect-square mt-4 bg-stone-100">
                    <Image
                      src="/images/products/chandan-sticks.jpg"
                      alt="Royal Mysore Sandalwood Sticks"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-[10px] text-amber-950 font-bold px-2.5 py-0.5 rounded border border-amber-300 shadow-sm">
                      Chandan Lakdi
                    </span>
                  </div>
                </GsapParallax>
                <GsapParallax speed={-10} className="col-span-2">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-300 shadow-xl group h-52 bg-stone-100">
                    <Image
                      src="/images/products/chandan-box.jpg"
                      alt="Luxury Sandalwood Drawer Gift Box"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-[11px] font-bold text-amber-950 px-3 py-1 rounded-md border border-amber-300 shadow-sm">
                      Bespoke Luxury Sliding Drawer Box
                    </span>
                  </div>
                </GsapParallax>
              </div>
            </div>
          </div>
        </GsapReveal>
      </section>

      {/* 9. VERIFIED CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8f6a1e]">
            COMMUNITY PRAISE
          </span>
          <GsapSplitHeading
            text="Echoes of Divine"
            highlight="Sandalwood"
            className="mt-1 font-serif text-2xl sm:text-4xl font-semibold text-[#16271b]"
          />
          <p className="mt-2 text-xs sm:text-sm text-[#4a574d]">
            Real experiences from Ayurvedic practitioners, temples, and luxury skincare devotees across
            India.
          </p>
        </GsapReveal>

        <GsapStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-[#fcfbf7] border border-[#e6dac3] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#c89b3c] mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c89b3c] text-[#c89b3c]" />
                  ))}
                </div>
                {rev.title && (
                  <h4 className="font-serif text-base font-bold text-[#16271b] mb-2">
                    &ldquo;{rev.title}&rdquo;
                  </h4>
                )}
                <p className="text-xs text-[#4a574d] leading-relaxed italic">&ldquo;{rev.comment}&rdquo;</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e6dac3] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#16271b]">{rev.userName}</p>
                  <p className="text-[11px] text-[#5c685e]">{rev.userCity}</p>
                </div>
                {rev.verified && (
                  <span className="text-[10px] font-semibold text-[#2f5b3a] bg-[#eef5ef] px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#cfe0d2]">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </GsapStaggerGrid>
      </section>

      {/* 10. NEWSLETTER & VIP SANCTUARY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal
          direction="up"
          className="rounded-3xl bg-gradient-to-r from-[#f7f2e8] via-[#fcfbf7] to-[#f1e9da] p-8 sm:p-12 text-center text-[#16271b] border border-[#d8c7a3] shadow-lg"
        >
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold tracking-widest text-[#8f6a1e] uppercase">
              JOIN THE ROYAL SANCTUARY
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#16271b]">
              Discover Our <span className="italic text-[#9a7220]">Sandalwood</span> Offers
            </h2>
            <p className="text-xs sm:text-sm text-[#4a574d]">
              Subscribe for private invitations to rare single-origin heartwood batches, Vedic seasonal
              harvesting rituals, and exclusive gift sets.
            </p>
            <NewsletterForm />
          </div>
        </GsapReveal>
      </section>
    </div>
  );
}
