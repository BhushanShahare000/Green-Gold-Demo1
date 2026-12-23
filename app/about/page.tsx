import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Award, ShieldCheck, Sparkles, CheckCircle2, Droplets, Leaf } from 'lucide-react';
import TrustBadges from '@/components/TrustBadges';

export const metadata: Metadata = {
  title: 'Our Heritage & Sacred Sandalwood Origin | Green Gold Organics',
  description:
    'Discover Green Gold Organics: ethical harvesting of 100% pure Mysore Sandalwood (Chandan), traditional stone milling in eco-friendly Kraft pouches, and heirloom luxury sliding drawer editions.',
};

export default function AboutPage() {
  return (
    <div className="space-y-14 sm:space-y-20 pb-20 bg-[#fcfbf7]">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#fdfcf9] via-[#fbf5e8] to-[#f4ead6] text-stone-900 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden border-b border-amber-200">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-900 bg-white px-4 py-1.5 rounded-full border border-amber-300 shadow-xs">
            HERITAGE BOTANICALS • PURE MYSORE CHANDAN
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Rooted in Vedic Sacred Forests. Crafted for Royalty.
          </h1>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed max-w-2xl mx-auto">
            Green Gold Organics was founded to resurrect the uncompromised purity of genuine Indian Sandalwood (<em>Santalum album</em>) — free from artificial perfumes, synthetic sawdust fillers, and premature harvesting.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold tracking-widest uppercase text-gold-700">
              OUR MISSION & INTEGRITY
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-noir-950">
              The Legend of Mysore Sandalwood (Chandan)
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              In Ayurvedic pharmacology, Sandalwood (*Chandana*) is classified as *Sheeta Virya* (deeply cooling) and *Varnya* (complexion-illuminating). Yet in modern markets, over 90% of commercial "sandalwood powders" and "incense" are adulterated with bleached sawdust, chemical musks, or synthetic fixatives.
            </p>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              At <strong>Green Gold Organics</strong>, we operate with unbending reverence for authenticity. Every stick, log, and pouch originates from sustainably managed mature Sandalwood heartwood aged over 25 years. We employ low-temperature granite pulverizers that prevent frictional heat degradation, locking in the natural alpha and beta santalol essential oils.
            </p>

            <div className="pt-2 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-noir-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>100% Certified Santalum Album (Mysore Botanical Strain)</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-noir-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Eco-Friendly Resealable Kraft Pouches with Aroma Lock</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-noir-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Handmade Rigid Sliding Drawer Packaging with Hot Gold Foil</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-noir-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Zero Animal Cruelty, Chemical Binders, or Artificial Colors</span>
              </div>
            </div>
          </div>

          {/* Right Product Grid Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold-800/40 shadow-xl group">
                <Image
                  src="/images/products/chandan-pouch.jpg"
                  alt="Green Gold Organics Chandan Pouch"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-gold-800/40 shadow-xl group mt-6">
                <Image
                  src="/images/products/chandan-sticks.jpg"
                  alt="Royal Mysore Sandalwood Sticks"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-2 relative h-60 rounded-2xl overflow-hidden border border-gold-800/40 shadow-xl group">
                <Image
                  src="/images/products/chandan-box.jpg"
                  alt="Luxury Sandalwood Drawer Box"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Harvesting Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-100/60 text-stone-900 border-2 border-amber-300 space-y-4 text-center shadow-xl">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 border border-amber-300 text-amber-800 mx-auto">
            <Leaf className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            Ethical Forestry &amp; Ecological Regeneration
          </h3>
          <p className="text-xs sm:text-sm text-stone-700 max-w-2xl mx-auto leading-relaxed">
            Sandalwood is a protected national treasure in India. For every mature tree harvested by our certified forest partners in Karnataka, five new saplings are planted and nurtured under forest-department supervision. By purchasing Green Gold Organics, you actively participate in the conservation of this sacred heritage tree.
          </p>
          <div className="pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore The Pure Collection</span>
              <Sparkles className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <TrustBadges />
    </div>
  );
}
