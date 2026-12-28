import { contentHandler } from '@/lib/contentApi';
import { saveCoupon } from '@/lib/couponStore';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';
import { getStore } from '@/lib/db';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Only staff can list codes, including unpublished offers.
export function GET() {
  if (!getAdminSession().authenticated) return unauthorizedAdminResponse();
  return NextResponse.json({ success: true, coupons: getStore().coupons });
}
export const POST = contentHandler(saveCoupon);
export const PUT = POST;
export const PATCH = POST;
export const DELETE = POST;
