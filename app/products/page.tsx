'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products as initialProducts, categories } from '@/lib/data/products';
import { Product } from '@/lib/types';
import ProductCard from '@/components/ProductCard';
import { Filter, SlidersHorizontal, X, Search } from 'lucide-react';

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [catalogProducts, setCatalogProducts] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Fetch live catalog from API so Admin additions/edits appear immediately
  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          setCatalogProducts(data.products);
        }
      })
      .catch(() => {
        // Keep initialProducts fallback
      });
  }, []);

  // Sync category or search from searchParams if user clicked header link
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const s = searchParams.get('search');
    if (s !== null) setSearchTerm(s);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return catalogProducts
      .filter((p) => {
        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
          return false;
        }
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            (p.tags || []).some((t) => t.toLowerCase().includes(q));
          if (!matches) return false;
        }
        if (priceRange === 'under-400' && p.price >= 400) return false;
        if (priceRange === '400-1000' && (p.price < 400 || p.price > 1000)) return false;
        if (priceRange === 'above-1000' && p.price <= 1000) return false;
        if (inStockOnly && !p.inStock) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [catalogProducts, selectedCategory, searchTerm, priceRange, inStockOnly, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
    setPriceRange('all');
    setInStockOnly(false);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchTerm !== '' ||
    priceRange !== 'all' ||
    inStockOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="mb-8 border-b border-amber-200 pb-6">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800">
          PURE MYSORE SANDALWOOD &amp; BOTANICALS
        </span>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
          Green Gold Organics Collection
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-2xl">
          Discover lab-certified Mysore Sandalwood sticks, cold-milled Chandan powder in Eco-Kraft pouches, luxury drawer gift sets, and Vedic skincare botanicals.
        </p>
      </div>

      {/* Quick Horizontal Category Pills on Mobile/Tablet */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-3 mb-4">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
            selectedCategory === 'all'
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white text-stone-700 border-amber-200'
          }`}
        >
          All ({catalogProducts.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-white text-stone-700 border-amber-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-amber-200/90 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-sm font-bold text-stone-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-amber-700" />
                Filters
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs text-rose-600 hover:underline font-semibold"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Search filter inside sidebar */}
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-2">
                Search Products
              </label>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-stone-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Chandan, Sticks, Box..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500 bg-amber-50/30"
                />
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold text-stone-700 mb-3 uppercase tracking-wider">
                Categories
              </h3>
              <div className="space-y-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white font-bold shadow-xs'
                      : 'text-stone-700 hover:bg-amber-50'
                  }`}
                >
                  <span>All Categories</span>
                  <span>{catalogProducts.length}</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white font-bold shadow-xs'
                        : 'text-stone-700 hover:bg-amber-50'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span>
                      {catalogProducts.filter((p) => p.categorySlug === cat.slug).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="border-t border-amber-100 pt-5">
              <h3 className="text-xs font-bold text-stone-700 mb-3 uppercase tracking-wider">
                Price Range
              </h3>
              <div className="space-y-2 text-xs text-stone-700">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under-400', label: 'Under ₹400' },
                  { id: '400-1000', label: '₹400 - ₹1,000' },
                  { id: 'above-1000', label: 'Above ₹1,000' },
                ].map((range) => (
                  <label key={range.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={priceRange === range.id}
                      onChange={() => setPriceRange(range.id)}
                      className="text-amber-600 focus:ring-amber-500"
                    />
                    <span>{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* In stock toggle */}
            <div className="border-t border-amber-100 pt-5">
              <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <span>In Stock items only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Products Grid */}
        <div className="flex-1">
          {/* Top Control Bar */}
          <div className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-600">
              Showing <strong className="text-stone-900">{filteredProducts.length}</strong> creations
              {selectedCategory !== 'all' && (
                <span>
                  {' '}
                  in <em>{categories.find((c) => c.slug === selectedCategory)?.name}</em>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Mobile filter toggle */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 text-xs font-bold text-amber-900"
              >
                <Filter className="w-3.5 h-3.5 text-amber-700" />
                <span>Filters</span>
              </button>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-stone-500 whitespace-nowrap">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-amber-200 text-xs font-semibold text-stone-800 focus:outline-none focus:border-amber-500 bg-white"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Product Name (A-Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active filter badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
              <span className="text-stone-500 font-medium">Active Filters:</span>
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-950 px-3 py-1 rounded-full font-semibold border border-amber-300">
                  Category: {categories.find((c) => c.slug === selectedCategory)?.name}
                  <button onClick={() => setSelectedCategory('all')}>
                    <X className="w-3 h-3 hover:text-rose-600" />
                  </button>
                </span>
              )}
              {searchTerm && (
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-950 px-3 py-1 rounded-full font-semibold border border-amber-300">
                  Search: &ldquo;{searchTerm}&rdquo;
                  <button onClick={() => setSearchTerm('')}>
                    <X className="w-3 h-3 hover:text-rose-600" />
                  </button>
                </span>
              )}
              {priceRange !== 'all' && (
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-950 px-3 py-1 rounded-full font-semibold border border-amber-300">
                  Price: {priceRange}
                  <button onClick={() => setPriceRange('all')}>
                    <X className="w-3 h-3 hover:text-rose-600" />
                  </button>
                </span>
              )}
              {inStockOnly && (
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-950 px-3 py-1 rounded-full font-semibold border border-amber-300">
                  In Stock Only
                  <button onClick={() => setInStockOnly(false)}>
                    <X className="w-3 h-3 hover:text-rose-600" />
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs text-rose-600 font-semibold underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-amber-200 p-8 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                No matching creations found
              </h3>
              <p className="text-xs text-stone-500 mt-2 max-w-sm mx-auto">
                We couldn&apos;t find any products matching your selected criteria. Try resetting filters or searching for another keyword.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 px-6 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-amber-200">
                <h3 className="font-serif text-base font-bold text-stone-900">Filter Collection</h3>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">
                  Category
                </h4>
                <div className="space-y-1 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setMobileFilterOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl ${
                      selectedCategory === 'all'
                        ? 'bg-amber-600 text-white font-bold'
                        : 'text-stone-700 hover:bg-amber-50'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setMobileFilterOpen(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl ${
                        selectedCategory === cat.slug
                          ? 'bg-amber-600 text-white font-bold'
                          : 'text-stone-700 hover:bg-amber-50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-amber-200 space-y-2">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  setMobileFilterOpen(false);
                }}
                className="w-full py-2.5 text-xs font-bold text-stone-700 bg-stone-100 rounded-xl"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 rounded-xl shadow-md"
              >
                Show Results ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-stone-500">
          Loading Green Gold Organics Collection...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
