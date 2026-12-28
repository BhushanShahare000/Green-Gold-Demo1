import { NextResponse } from 'next/server';
import { getStore } from '@/lib/db';
import { evaluateCoupon } from '@/lib/couponRules';

export const dynamic = 'force-dynamic';

// Both public methods quote a single code against the latest stored rules.
function quote(code: unknown, subtotal: unknown) {
  const amount = typeof subtotal === 'string' ? Number(subtotal) : subtotal;
  const result = evaluateCoupon(getStore().coupons, code, amount);
  return NextResponse.json(result, {
    status: result.success ? 200 : 400,
    headers: { 'Cache-Control': 'no-store' },
  });
}
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  return quote(params.get('code'), params.get('subtotal'));
}
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  return quote(body?.code, body?.subtotal);
}
