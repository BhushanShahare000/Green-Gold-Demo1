import { NextResponse } from 'next/server';
import { getReviews, addReview, deleteReview } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';
import { Review } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId') || undefined;

  const reviews = getReviews(productId);
  return NextResponse.json({ success: true, count: reviews.length, reviews });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.userName || !body.comment || !body.rating) {
      return NextResponse.json(
        { success: false, message: 'Name, rating, and comment are required' },
        { status: 400 }
      );
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: body.productId || 'ih-001',
      userName: body.userName,
      rating: Number(body.rating),
      comment: body.comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };

    const saved = addReview(newReview);

    return NextResponse.json(
      { success: true, message: 'Review added successfully', review: saved },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Review id is required' },
      { status: 400 }
    );
  }

  const removed = deleteReview(id);
  if (!removed) {
    return NextResponse.json(
      { success: false, message: 'Review not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Review deleted successfully',
  });
}
