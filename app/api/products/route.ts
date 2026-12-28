import { resolveCategory } from '@/lib/contentStore';
import { NextResponse } from 'next/server';
import { getProducts, addProduct } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';
import { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const sort = searchParams.get('sort');

  let filtered = [...getProducts()];

  if (category && category !== 'all') {
    filtered = filtered.filter((p) => p.categorySlug === category);
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q)),
    );
  }

  if (sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return NextResponse.json({
    success: true,
    count: filtered.length,
    products: filtered,
  });
}

export async function POST(request: Request) {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  try {
    const body = await request.json();
    if (body.stockCount !== undefined && (!Number.isSafeInteger(body.stockCount) || body.stockCount < 0)) {
      return NextResponse.json(
        { success: false, message: 'Stock must be a non-negative whole number' },
        { status: 400 },
      );
    }
    if (body.stockCount === 0) body.inStock = false;
    if (!body.name || !body.price) {
      return NextResponse.json({ success: false, message: 'Name and price are required' }, { status: 400 });
    }

    const price = Number(body.price);
    const originalPrice = Number(body.originalPrice) || Math.round(price * 1.2);
    const discountPercent =
      originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    const match = resolveCategory(body);
    if (!match)
      return NextResponse.json(
        { success: false, message: 'Select an existing category.' },
        { status: 400 },
      );
    body.categorySlug = match.slug;
    body.category = match.name;
    const newProduct: Product = {
      id: `gg-${Date.now()}`,
      slug:
        body.slug ||
        `${body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`,
      name: String(body.name).trim(),
      category: body.category || 'Sandalwood & Chandan',
      categorySlug: body.categorySlug,
      price,
      originalPrice,
      discountPercent,
      rating: 0,
      reviewsCount: 0,
      image: body.image || '/images/products/chandan-pouch.jpg',
      gallery: [body.image || '/images/products/chandan-pouch.jpg'],
      shortDescription: body.shortDescription || '',
      description: body.description || body.shortDescription || '',
      benefits: body.benefits || [],
      ingredients: body.ingredients || [],
      howToUse: body.howToUse || [],
      sizes: body.sizes || [body.defaultSize || '100g'],
      defaultSize: body.defaultSize || '100g',
      inStock: body.inStock !== undefined ? Boolean(body.inStock) : true,
      stockCount: body.stockCount ?? 50,
      featured: Boolean(body.featured),
      bestSeller: Boolean(body.bestSeller),
      isNew: Boolean(body.isNew),
      tags: body.tags || [],
      sku: body.sku || `GG-${Date.now().toString().slice(-6)}`,
    };

    const saved = addProduct(newProduct);

    return NextResponse.json(
      { success: true, message: 'Product created successfully', product: saved },
      { status: 201 },
    );
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || 'Server error' }, { status: 500 });
  }
}
