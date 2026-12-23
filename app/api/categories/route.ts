import { NextResponse } from 'next/server';
import { categories } from '@/lib/data/products';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    success: true,
    categories,
  });
}

