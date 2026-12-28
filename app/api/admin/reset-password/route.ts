import { NextResponse } from 'next/server';
import {
  ensureAdminAccount,
  getAdminSession,
  getResetRecoveryKey,
  updateAdminPassword,
  verifyAdminCredentials,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newPassword = String(body.newPassword || '');

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: 'New password must be at least 6 characters' },
        { status: 400 }
      );
    }

    const session = getAdminSession();

    // Case 1: Logged-in admin changing password with currentPassword
    if (session.authenticated && body.currentPassword) {
      const valid = await verifyAdminCredentials(
        session.email || '',
        String(body.currentPassword)
      );
      if (!valid) {
        return NextResponse.json(
          { success: false, message: 'Current password is incorrect' },
          { status: 401 }
        );
      }
      await updateAdminPassword(newPassword);
      return NextResponse.json({
        success: true,
        message: 'Admin password updated successfully',
      });
    }

    // Case 2: Forgot password reset using email + recovery key (ADMIN_RESET_KEY)
    const email = String(body.email || '').trim().toLowerCase();
    const recoveryKey = String(body.recoveryKey || '').trim();
    const admin = await ensureAdminAccount();

    if (!email || !recoveryKey) {
      return NextResponse.json(
        { success: false, message: 'Email and recovery key are required' },
        { status: 400 }
      );
    }

    if (email !== admin.email.toLowerCase() || recoveryKey !== getResetRecoveryKey()) {
      return NextResponse.json(
        { success: false, message: 'Invalid admin email or recovery key' },
        { status: 401 }
      );
    }

    await updateAdminPassword(newPassword);
    return NextResponse.json({
      success: true,
      message: 'Password reset successfully. You can now sign in with your new password.',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Password reset failed' },
      { status: 500 }
    );
  }
}
