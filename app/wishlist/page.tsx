'use client';

import React from 'react';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingBag, Trash2, Sparkles } from 'lucide-react';

export default function WishlistPage() {
  const { items, toggleWishlist } = useWishlist();
  const { addItem, setIsCartOpen } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto border border-rose-200">
          <Heart className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
          Your Wishlist is Empty
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto">
          Save your favorite Mysore Sandalwood powders, Chandan sticks, and organic botanicals by tapping the heart icon.
        </p>
        <div className="pt-2">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Browse Collection</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="border-b border-amber-200 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
          SAVED SELECTIONS
        </span>
        <h1 className="mt-1 font-serif text-3xl font-extrabold text-stone-900">
          My Saved Botanical Wishlist ({items.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl border border-amber-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
          >
            <div className="relative aspect-square overflow-hidden bg-amber-50/40">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/95 text-rose-500 hover:bg-white shadow-sm border border-rose-100"
                title="Remove from wishlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  {product.category}
                </span>
                <h3 className="font-serif text-sm font-bold text-stone-900 truncate mt-1">
                  <Link href={`/products/${product.slug}`} className="hover:text-amber-800">
                    {product.name}
                  </Link>
                </h3>
                <p className="mt-1 text-base font-extrabold text-stone-900">₹{product.price}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  addItem(product, 1);
                  toggleWishlist(product);
                  setIsCartOpen(true);
                }}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move to Basket</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
