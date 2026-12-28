import { resolveCategory } from '@/lib/contentStore';
import { NextResponse } from 'next/server';
import { getProductByIdOrSlug, updateProduct, deleteProduct } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const product = getProductByIdOrSlug(params.id);

  if (!product) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    product,
  });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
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
    if ('categorySlug' in body || 'category' in body) {
      const match = resolveCategory(body);
      if (!match)
        return NextResponse.json(
          { success: false, message: 'Select an existing category.' },
          { status: 400 },
        );
      body.categorySlug = match.slug;
      body.category = match.name;
    }
    const updated = updateProduct(params.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      product: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  const deleted = deleteProduct(params.id);
  if (!deleted) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    message: 'Product deleted successfully',
  });
}
