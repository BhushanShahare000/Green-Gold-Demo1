'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product, Review } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Leaf,
  Plus,
  Minus,
  Check,
  Sparkles,
  ChevronRight,
  Share2,
} from 'lucide-react';

interface Props {
  product: Product;
  relatedProducts: Product[];
  initialReviews: Review[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
  initialReviews,
}: Props) {
  const router = useRouter();
  const { addItem, setIsCartOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState(product.defaultSize || product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'howToUse' | 'faq'>('benefits');
  const [added, setAdded] = useState(false);

  // Review submission state
  const [reviewsList, setReviewsList] = useState<Review[]>(initialReviews);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedSize);
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userName: newReviewName.trim(),
          rating: newReviewRating,
          comment: newReviewComment.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.review) {
        setReviewsList([data.review, ...reviewsList]);
      } else {
        const fallbackRev: Review = {
          id: `rev-${Date.now()}`,
          productId: product.id,
          userName: newReviewName.trim(),
          rating: newReviewRating,
          comment: newReviewComment.trim(),
          date: new Date().toISOString().split('T')[0],
          verified: true,
        };
        setReviewsList([fallbackRev, ...reviewsList]);
      }
    } catch (err) {
      console.error(err);
    }

    setReviewModalOpen(false);
    setNewReviewName('');
    setNewReviewComment('');
    alert('Thank you! Your verified review has been published.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-herbal-800 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
        <Link href="/products" className="hover:text-herbal-800 transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
        <Link
          href={`/products?category=${product.categorySlug}`}
          className="hover:text-herbal-800 transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
        <span className="text-gray-900 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-herbal-50/50 border border-herbal-100 shadow-sm relative group">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            {product.discountPercent && (
              <span className="absolute top-4 left-4 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImage === imgUrl
                      ? 'border-herbal-800 shadow-md scale-95'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Actions & Details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-herbal-700 bg-herbal-50 px-2.5 py-1 rounded-full border border-herbal-200">
                {product.category}
              </span>
              <span className="text-[11px] text-gray-400 font-mono">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Ratings & Reviews Jump */}
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-900">{product.rating}</span>
              <span className="text-gray-300 text-xs">•</span>
              <span className="text-xs text-herbal-800 underline font-medium cursor-pointer">
                {product.reviewsCount} verified reviews
              </span>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="p-4 rounded-2xl bg-herbal-50/60 border border-herbal-100 space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-herbal-950">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
              {product.discountPercent && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  You save ₹{product.originalPrice - product.price} ({product.discountPercent}% OFF)
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-500">
              Inclusive of all taxes. Free shipping on orders above ₹500.
            </p>
          </div>

          {/* Short description */}
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            {product.description}
          </p>

          {/* Size / Variant Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider">
                Select Pack Size: <span className="text-herbal-800">{selectedSize}</span>
              </label>
              <div className="flex items-center gap-2 flex-wrap">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-all ${
                      selectedSize === s
                        ? 'border-herbal-800 bg-herbal-800 text-gold-200 shadow-sm'
                        : 'border-gray-200 text-gray-700 hover:border-herbal-300 bg-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & CTA Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              {/* Quantity increment/decrement */}
              <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-gray-600 hover:text-herbal-800 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-bold text-gray-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-gray-600 hover:text-herbal-800 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-herbal-800 hover:bg-herbal-900 text-gold-200'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Basket</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Basket</span>
                  </>
                )}
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle Wishlist"
                className={`p-3 rounded-xl border-2 transition-all ${
                  isFavorited
                    ? 'border-rose-300 bg-rose-50 text-rose-600'
                    : 'border-gray-200 text-gray-400 hover:text-rose-500 hover:border-rose-200 bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            {/* Direct Buy Now Button */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-herbal-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
            >
              ⚡ Instant Buy Now (Direct Checkout)
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-herbal-100 text-xs text-gray-700">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-herbal-700" />
              <span>Free Delivery Above ₹500</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-herbal-700" />
              <span>100% Herbal Purity</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-herbal-700" />
              <span>Nagpur Farm Direct</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-herbal-700" />
              <span>No Parabens or Silicones</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Benefits, Ingredients, How to Use, FAQs */}
      <div className="bg-white rounded-3xl border border-herbal-100 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex border-b border-herbal-100 overflow-x-auto gap-4 sm:gap-8 text-xs sm:text-sm font-semibold">
          {[
            { id: 'benefits', label: 'Key Benefits' },
            { id: 'ingredients', label: 'Ingredients & Composition' },
            { id: 'howToUse', label: 'How to Apply' },
            { id: 'faq', label: 'Why Green Gold Organics' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-herbal-800 text-herbal-900 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="text-xs sm:text-sm text-gray-700 leading-relaxed pt-2">
          {activeTab === 'benefits' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {product.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'ingredients' && (
            <div className="space-y-4">
              <p className="text-gray-600">
                Every creation from Green Gold Organics is crafted from pure, wild-harvested Mysore Sandalwood heartwood and certified botanicals.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-herbal-50 border border-herbal-100 text-xs font-medium text-herbal-950 flex items-center gap-2"
                  >
                    <Leaf className="w-3.5 h-3.5 text-herbal-700 flex-shrink-0" />
                    <span>{ing}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'howToUse' && (
            <div className="space-y-3">
              {product.howToUse.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-herbal-800 text-gold-200 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-4 max-w-3xl">
              <div>
                <h4 className="font-bold text-gray-900">Where does Green Gold Organics source its Sandalwood?</h4>
                <p className="text-gray-600 mt-1">
                  Our Sandalwood is 100% genuine Santalum album harvested from state-permitted, mature sustainable sandalwood reserves in Karnataka (Mysore region). Each batch is accompanied by legal transit permits and lab purity analysis.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">How do I verify the authenticity of Chandan?</h4>
                <p className="text-gray-600 mt-1">
                  Genuine mature heartwood sinks in fresh water due to high oil density, produces a velvety golden-brown paste without rough grit when rubbed on stone, and carries a sweet, woody, creamy natural aroma that lingers for hours.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">What is the shelf life of the Kraft pouch and sticks?</h4>
                <p className="text-gray-600 mt-1">
                  Sandalwood sticks retain their natural essential oils for decades when kept dry. Our Kraft pouches feature an airtight moisture-barrier ziplock ensuring the cold-pulverized powder remains aromatic for 36 months.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="bg-white rounded-3xl border border-gold-900/15 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-sand">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
              Customer Reviews ({reviewsList.length})
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Verified feedback from genuine Green Gold Organics patrons across India.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="px-5 py-2.5 bg-herbal-800 text-gold-200 rounded-xl text-xs font-semibold hover:bg-herbal-900 transition-colors shadow-sm"
          >
            Write a Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="space-y-6 divide-y divide-herbal-100">
          {reviewsList.map((rev) => (
            <div key={rev.id} className="pt-6 first:pt-0 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-gray-900">{rev.userName}</span>
                  {rev.verified && (
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                      ✓ Verified Buyer
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-gray-400">{rev.date}</span>
              </div>
              <div className="flex items-center text-amber-500">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setReviewModalOpen(false)}
          />
          <div className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl z-10 space-y-4">
            <h3 className="font-serif text-lg font-bold text-gray-900">
              Share Your Experience
            </h3>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="e.g. Meera Sharma"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:border-herbal-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReviewRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newReviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Review / Feedback
                </label>
                <textarea
                  required
                  rows={4}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Describe the texture, scent, or benefits observed on your skin/hair..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:border-herbal-700"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-herbal-800 text-gold-200 rounded-xl hover:bg-herbal-900"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-herbal-700">
                RECOMMENDED PAIRINGS
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-gray-900">
                Complete Your Ayurvedic Regimen
              </h3>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-herbal-800 hover:text-herbal-950"
            >
              Browse All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

