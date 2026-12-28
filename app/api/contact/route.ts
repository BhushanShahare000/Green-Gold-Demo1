import { NextResponse } from 'next/server';
import { addEnquiry, getEnquiries } from '@/lib/db';
import { getAdminSession, unauthorizedAdminResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!getAdminSession().authenticated) {
    return unauthorizedAdminResponse();
  }
  const enquiries = getEnquiries();
  return NextResponse.json({
    success: true,
    count: enquiries.length,
    enquiries,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, message: 'Name, email and message are required' },
        { status: 400 }
      );
    }

    const saved = addEnquiry({
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      message: body.message,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Your enquiry has been received by our Green Gold Organics team.',
        enquiry: saved,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
