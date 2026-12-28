import { NextResponse } from 'next/server';
import { getOrders, addOrder } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';
import { Order } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  try {
    const orders = getOrders();
    return NextResponse.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Cart items cannot be empty' },
        { status: 400 }
      );
    }

    if (!body.shippingAddress || !body.shippingAddress.fullName || !body.shippingAddress.phone) {
      return NextResponse.json(
        { success: false, message: 'Shipping contact information is incomplete' },
        { status: 400 }
      );
    }

    const orderNumber = `IH-ORD-${Date.now().toString().slice(-6)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      items: body.items,
      subtotal: body.subtotal,
      discount: body.discount || 0,
      shippingFee: body.shippingFee || 0,
      total: body.total,
      couponCode: body.couponCode || undefined,
      shippingAddress: body.shippingAddress,
      paymentMethod: body.paymentMethod || 'COD',
      paymentStatus: body.paymentMethod === 'COD' ? 'PENDING' : 'PAID',
      orderStatus: 'PLACED',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    };

    const saved = addOrder(newOrder);

    return NextResponse.json(
      {
        success: true,
        message: 'Order created and persisted successfully',
        order: saved,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Internal error' },
      { status: 500 }
    );
  }
}
