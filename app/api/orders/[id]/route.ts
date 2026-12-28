import { NextResponse } from 'next/server';
import { getOrders, updateOrderStatus } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  const orders = getOrders();
  const order = orders.find((o) => o.id === params.id || o.orderNumber === params.id);

  if (!order) {
    return NextResponse.json({ success: false, message: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, order });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  try {
    const { status } = await request.json();
    if (!['PLACED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].includes(status)) {
      return NextResponse.json({ success: false, message: 'Invalid order status' }, { status: 400 });
    }
    const updated = updateOrderStatus(params.id, status);

    if (!updated) {
      return NextResponse.json({ success: false, message: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: `Order status updated to ${status}`,
      order: updated,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

