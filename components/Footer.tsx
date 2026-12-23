import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Award, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f1f14] text-amber-100/80 pt-16 pb-12 border-t-2 border-amber-600/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-amber-900/40">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400/60 bg-stone-950 shadow-lg">
                <Image
                  src="/images/brand/logo.png"
                  alt="Green Gold Organics Official Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  GREEN GOLD
                  <span className="text-[10px] font-sans font-bold tracking-widest text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/50">
                    ORGANICS
                  </span>
                </span>
                <span className="text-[10px] tracking-widest text-amber-300/90 font-medium uppercase">
                  Pure Mysore Sandalwood & Forest Botanicals
                </span>
              </div>
            </Link>
            <p className="text-xs text-amber-100/70 leading-relaxed max-w-sm">
              Green Gold Organics is dedicated to preserving the sacred heritage of authentic Mysore Sandalwood (*Santalum album*). We harvest mature, fragrant heartwood to create pure Chandan sticks, cold-milled powders in hermetic Kraft pouches, and heirloom luxury sliding drawer gift sets.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-amber-300 text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                100% Pure Mysore Heartwood
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                Lab-Tested Santalol Purity
              </span>
            </div>
          </div>

          {/* Col 2: Top Chandan Products */}
          <div>
            <h4 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Sandalwood Creations
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/products/pure-chandan-powder"
                  className="hover:text-amber-300 transition-colors"
                >
                  Pure Chandan Powder (Kraft Pouch)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/royal-mysore-sandalwood-sticks"
                  className="hover:text-amber-300 transition-colors"
                >
                  Royal Mysore Sticks (Chandan Lakdi)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/luxury-sandalwood-drawer-gift-box"
                  className="hover:text-amber-300 transition-colors"
                >
                  Luxury Drawer Box Edition
                </Link>
              </li>
              <li>
                <Link
                  href="/products/mysore-chandan-essential-oil"
                  className="hover:text-amber-300 transition-colors"
                >
                  Pure Sandalwood Oil (Steam Distilled)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/rakta-chandan-red-sandalwood-powder"
                  className="hover:text-amber-300 transition-colors"
                >
                  Rakta Chandan (Red Sandalwood)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Sacred Collections */}
          <div>
            <h4 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Botanical Sanctum
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/products?category=botanical-skincare"
                  className="hover:text-amber-300 transition-colors"
                >
                  Kumkumadi & Royal Saffron
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=organic-powders"
                  className="hover:text-amber-300 transition-colors"
                >
                  Forest Ubtans & Kasturi Manjal
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=vedic-rituals"
                  className="hover:text-amber-300 transition-colors"
                >
                  Natural Stone Sahana Slabs
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=vedic-rituals"
                  className="hover:text-amber-300 transition-colors"
                >
                  Temple Havan Chandan Samidha
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=luxury-editions"
                  className="hover:text-amber-300 transition-colors"
                >
                  Royal Wedding & Festive Hampers
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Verification */}
          <div>
            <h4 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Heritage Sanctum
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Green Gold Organics Sanctuary, Mysore & Nagpur, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="tel:+919421708516" className="hover:text-amber-300 transition-colors">
                  +91 94217 08516
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="mailto:care@greengoldorganics.in" className="hover:text-amber-300 transition-colors">
                  care@greengoldorganics.in
                </a>
              </li>
              <li className="pt-2">
                <div className="p-3 bg-[#162a1c] border border-amber-800/40 rounded-xl">
                  <p className="text-[11px] text-amber-300 font-semibold mb-1">
                    🌿 Ethical Harvesting Pledge
                  </p>
                  <p className="text-[10px] text-amber-100/70">
                    Sustainably managed Karnataka forest plantations with government transit permits and zero synthetic dilution.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-200/60 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Green Gold Organics. All rights reserved. Pure Mysore Sandalwood & Forest Botanicals.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-amber-300 transition-colors">
              Purity Guarantee
            </Link>
            <Link href="/contact" className="hover:text-amber-300 transition-colors">
              Corporate Gifting
            </Link>
            <Link href="/admin" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
