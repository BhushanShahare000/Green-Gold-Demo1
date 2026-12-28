import { NextResponse } from 'next/server';
import { contentHandler } from '@/lib/contentApi';
import { countedCategories, saveCategory } from '@/lib/contentStore';
export const POST = contentHandler(saveCategory);
export const PUT = POST;
export const DELETE = POST;

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    success: true,
    categories: countedCategories(),
  });
}
