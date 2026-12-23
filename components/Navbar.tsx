'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { products } from '@/lib/data/products';
import { Product } from '@/lib/types';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  Shield,
  Layers,
  Award,
} from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      const results = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-900/10 text-stone-900 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-stone-700 hover:text-amber-800 hover:bg-amber-50 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </button>
            </div>

            {/* Brand Logo with Image */}
            <div className="flex-shrink-0 flex items-center min-w-0">
              <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
                <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-amber-500/50 p-0.5 bg-stone-950 shadow-sm group-hover:scale-105 group-hover:border-amber-500 transition-all flex-shrink-0">
                  <Image
                    src="/images/brand/logo.png"
                    alt="Green Gold Organics Official Logo"
                    fill
                    sizes="44px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-serif text-base sm:text-xl font-bold tracking-tight text-stone-900 flex items-center gap-1.5 whitespace-nowrap">
                    GREEN GOLD
                    <span className="hidden sm:inline-block text-[10px] font-sans font-bold tracking-widest uppercase text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300">
                      ORGANICS
                    </span>
                  </span>
                  <span className="hidden md:block text-[10px] tracking-widest text-amber-800/90 font-semibold uppercase truncate">
                    Chandan &amp; Organic Herbal Botanicals
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links (Clean & Limited) */}
            <nav className="hidden lg:flex items-center gap-7">
              <Link
                href="/"
                className="text-sm font-semibold text-stone-700 hover:text-amber-800 transition-colors"
              >
                Home
              </Link>

              {/* Shop Dropdown: Chandan Categories + Herbal Products */}
              <div className="relative group">
                <Link
                  href="/products"
                  className="flex items-center gap-1 text-sm font-semibold text-stone-700 hover:text-amber-800 transition-colors py-2"
                >
                  Shop Collection
                  <ChevronDown className="w-4 h-4 text-amber-600 group-hover:text-amber-800 transition-transform group-hover:rotate-180" />
                </Link>

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 w-72 bg-white border border-amber-200/90 rounded-2xl shadow-xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link
                    href="/products"
                    className="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-800 hover:bg-amber-50"
                  >
                    All Chandan &amp; Herbal Products &rarr;
                  </Link>
                  <div className="h-px bg-amber-100 my-1"></div>
                  <Link
                    href="/products?category=sandalwood-chandan"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                  >
                    <span className="text-amber-600">🪵</span> Chandan Sticks, Powder &amp; Oils
                  </Link>
                  <Link
                    href="/products?category=organic-powders"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                  >
                    <span className="text-amber-600">🌿</span> Herbal Powders &amp; Ubtans
                  </Link>
                  <Link
                    href="/products?category=botanical-skincare"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                  >
                    <span className="text-amber-600">✨</span> Herbal Skincare &amp; Serums
                  </Link>
                  <Link
                    href="/products?category=luxury-editions"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                  >
                    <span className="text-amber-600">🎁</span> Luxury Gift Editions
                  </Link>
                  <Link
                    href="/products?category=vedic-rituals"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                  >
                    <span className="text-amber-600">🪨</span> Vedic Rituals &amp; Dhoop
                  </Link>
                </div>
              </div>

              <Link
                href="/products?category=organic-powders"
                className="text-sm font-semibold text-stone-700 hover:text-amber-800 transition-colors"
              >
                Herbal Care
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-stone-700 hover:text-amber-800 transition-colors"
              >
                Heritage
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-stone-700 hover:text-amber-800 transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center gap-1 sm:gap-2.5 flex-shrink-0">
              {/* Search Toggle */}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setTimeout(() => searchInputRef.current?.focus(), 100);
                }}
                className="p-2 text-stone-700 hover:text-amber-800 hover:bg-amber-50 rounded-full transition-colors"
                aria-label="Search products"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/wishlist"
                className="p-2 text-stone-700 hover:text-amber-800 hover:bg-amber-50 rounded-full relative transition-colors"
                aria-label="View wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-amber-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-stone-700 hover:text-amber-800 hover:bg-amber-50 rounded-full relative transition-colors"
                aria-label="View cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-amber-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              {/* Admin Portal Shortcut */}
              <Link
                href="/admin"
                className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-amber-50 hover:bg-amber-100 hover:text-amber-900 px-3 py-1.5 rounded-full border border-amber-200/80 transition-colors shadow-sm"
                title="Green Gold Organics Admin Panel"
              >
                <Shield className="w-3.5 h-3.5 text-amber-700" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Live Search Drawer / Overlay */}
        {searchOpen && (
          <div className="border-t border-amber-200 bg-white/98 shadow-xl py-4 px-4 sm:px-6 animate-fadeIn">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-amber-600" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pure chandan powder, sticks bundle, luxury drawer box, ubtan..."
                  className="w-full pl-12 pr-10 py-3 rounded-xl border border-amber-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-500 focus:outline-none text-sm font-medium bg-amber-50/50 text-stone-900 placeholder-stone-400"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-3 p-1 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Live search results preview */}
              {searchResults.length > 0 && (
                <div className="mt-3 bg-white border border-amber-200 rounded-xl overflow-hidden shadow-2xl divide-y divide-amber-100">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-4 p-3 hover:bg-amber-50/60 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-amber-200"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-stone-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-amber-800 font-medium">
                          {product.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-amber-700">
                          ₹{product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="block text-[11px] text-gray-400 line-through">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="w-full py-2.5 text-center text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 transition-colors"
                  >
                    View all matching products &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-amber-200 bg-white shadow-2xl px-4 pt-4 pb-6 space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold text-stone-900 hover:bg-amber-50"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-bold text-amber-800 hover:bg-amber-50"
            >
              All Green Gold Creations (14)
            </Link>
            <Link
              href="/products?category=sandalwood-chandan"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-amber-50 pl-6"
            >
              🪵 Pure Chandan Sticks & Powder
            </Link>
            <Link
              href="/products?category=luxury-editions"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-amber-50 pl-6"
            >
              🎁 Luxury Drawer Edition Box
            </Link>
            <Link
              href="/products?category=organic-powders"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-amber-50 pl-6"
            >
              📦 Kraft Pouch Powders & Ubtans
            </Link>
            <Link
              href="/products?category=botanical-skincare"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-amber-50 pl-6"
            >
              ✨ Forest Aloe & Kumkumadi
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold text-stone-900 hover:bg-amber-50"
            >
              Brand Heritage & Purity
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold text-stone-900 hover:bg-amber-50"
            >
              Contact & Store
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-200"
            >
              🛡️ Admin Dashboard
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
