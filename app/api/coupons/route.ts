import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function evaluateCoupon(code: string, subtotal: number) {
  const cleanCode = (code || '').trim().toUpperCase();

  if (cleanCode === 'CHANDAN10' || cleanCode === 'GOLD10' || cleanCode === 'AYUR10') {
    const discount = Math.round(subtotal * 0.1);
    return {
      status: 200,
      data: {
        success: true,
        code: cleanCode,
        discountPercent: 10,
        discountAmount: discount,
        message: '10% Sacred Sandalwood discount applied successfully',
      },
    };
  }

  if (cleanCode === 'GOLD20' || cleanCode === 'HERBAL20') {
    if (subtotal < 1000) {
      return {
        status: 400,
        data: { success: false, message: `${cleanCode} requires minimum order of ₹1000` },
      };
    }
    const discount = Math.round(subtotal * 0.2);
    return {
      status: 200,
      data: {
        success: true,
        code: cleanCode,
        discountPercent: 20,
        discountAmount: discount,
        message: '20% Royal Sanctuary discount applied successfully',
      },
    };
  }

  if (cleanCode === 'FIRST50') {
    if (subtotal < 300) {
      return {
        status: 400,
        data: { success: false, message: 'FIRST50 requires minimum order of ₹300' },
      };
    }
    return {
      status: 200,
      data: {
        success: true,
        code: 'FIRST50',
        discountAmount: 50,
        message: 'Flat ₹50 First Order discount applied',
      },
    };
  }

  return {
    status: 400,
    data: { success: false, message: 'Invalid or expired promo code. Try AYUR10' },
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code') || '';
    const subtotal = parseFloat(searchParams.get('subtotal') || '1000');
    const result = evaluateCoupon(code, subtotal);
    return NextResponse.json(result.data, { status: result.status });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { code, subtotal = 0 } = await request.json();
    const result = evaluateCoupon(code, subtotal);
    return NextResponse.json(result.data, { status: result.status });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

