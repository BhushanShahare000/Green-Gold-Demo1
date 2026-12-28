import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getAdminAccount, saveAdminAccount } from './db';

export const ADMIN_COOKIE_NAME = 'gg_admin_session';

function getJwtSecret(): string {
  return process.env.JWT_SECRET || 'greengold-organics-dev-secret-change-in-prod';
}

export function getDefaultAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || 'admin@greengoldorganics.in').trim().toLowerCase();
}

export function getResetRecoveryKey(): string {
  return (process.env.ADMIN_RESET_KEY || 'GG-RESET-2026').trim();
}

export async function ensureAdminAccount() {
  const existing = getAdminAccount();
  if (existing && existing.email && existing.passwordHash) {
    return existing;
  }
  const email = getDefaultAdminEmail();
  const initialPassword = process.env.ADMIN_PASSWORD || 'GreenGold@2026';
  const passwordHash = await bcrypt.hash(initialPassword, 10);
  return saveAdminAccount({
    email,
    passwordHash,
    updatedAt: new Date().toISOString(),
  });
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const admin = await ensureAdminAccount();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== admin.email.toLowerCase()) {
    return false;
  }
  return bcrypt.compare(password, admin.passwordHash);
}

export async function updateAdminPassword(newPassword: string) {
  const admin = await ensureAdminAccount();
  const passwordHash = await bcrypt.hash(newPassword, 10);
  return saveAdminAccount({
    email: admin.email,
    passwordHash,
    updatedAt: new Date().toISOString(),
  });
}

export function signAdminToken(email: string): string {
  return jwt.sign({ role: 'admin', email }, getJwtSecret(), { expiresIn: '7d' });
}

export function verifyAdminToken(token: string): { role: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as { role?: string; email?: string };
    if (decoded && decoded.role === 'admin' && decoded.email) {
      return { role: decoded.role, email: decoded.email };
    }
    return null;
  } catch {
    return null;
  }
}

export function getAdminSession(): { authenticated: boolean; email?: string } {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return { authenticated: false };
    const verified = verifyAdminToken(token);
    if (!verified) return { authenticated: false };
    return { authenticated: true, email: verified.email };
  } catch {
    return { authenticated: false };
  }
}

export function unauthorizedAdminResponse() {
  return NextResponse.json(
    { success: false, message: 'Admin authentication required' },
    { status: 401 }
  );
}
