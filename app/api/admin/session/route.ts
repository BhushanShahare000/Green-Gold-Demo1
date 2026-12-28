import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = getAdminSession();
  return NextResponse.json({
    success: true,
    authenticated: session.authenticated,
    email: session.email || null,
  });
}
