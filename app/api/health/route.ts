import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    brand: 'Green Gold Organics',
    server: 'Green Gold Organics Fullstack Server',
    store: 'Pure Mysore Sandalwood & Forest Botanicals',
    timestamp: new Date().toISOString(),
  });
}
