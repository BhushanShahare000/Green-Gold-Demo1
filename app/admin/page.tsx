import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import SignIn from './SignIn';
import { adminUrl, findTab } from './routes';

export const dynamic = 'force-dynamic';

export default function AdminLogin({ searchParams }: { searchParams: { next?: string } }) {
  // Only accept a known section as a return destination.
  const tab = findTab(searchParams.next) ?? 'Overview';
  // Reuse a valid cookie without showing the sign-in form.
  if (getAdminSession().authenticated) redirect(adminUrl(tab));
  return <SignIn tab={tab} />;
}
