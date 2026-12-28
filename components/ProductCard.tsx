'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { Heart, ShoppingBag, Star, Check, Sparkles } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-[#e6dac3] overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#c89b3c] transition-all duration-300 flex flex-col justify-between">
      {/* Product Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-[#f7f2e8]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges container */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-[#16271b] text-[#f5dfb0] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide border border-[#c89b3c]/50">
              COLLECTOR EDITION
            </span>
          )}
          {product.discountPercent && !product.isNew && (
            <span className="bg-[#9a7220] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs tracking-wide">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-white/95 text-[#16271b] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1 border border-[#d8c18b]">
              <Sparkles className="w-2.5 h-2.5 text-[#c89b3c]" />
              PURE BOTANICAL
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm z-10 ${
            isFavorited
              ? 'bg-rose-50 text-rose-600'
              : 'bg-white/90 text-stone-400 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Size Badge */}
        <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-stone-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-amber-200 shadow-sm">
          {product.defaultSize}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Category */}
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
            {product.category}
          </span>

          {/* Product Name */}
          <h3 className="mt-1 font-serif text-base font-bold text-stone-900 line-clamp-2 group-hover:text-amber-800 transition-colors">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          {/* Ratings */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="ml-1 text-xs font-bold text-stone-800">{product.rating}</span>
            </div>
            <span className="text-stone-300 text-xs">•</span>
            <span className="text-xs text-stone-500">({product.reviewsCount} reviews)</span>
          </div>

          {/* Short summary */}
          <p className="mt-2 text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Action */}
        <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-stone-900">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-800 font-semibold">100% Pure Botanical</span>
          </div>

          {/* Add to Cart button */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95 shadow-xs ${
              added
                ? 'bg-emerald-700 text-white scale-[1.03]'
                : 'bg-[#16271b] hover:bg-[#233b2a] text-[#f5dfb0] border border-[#c89b3c]/40'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
