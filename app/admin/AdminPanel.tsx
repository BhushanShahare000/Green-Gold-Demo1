'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Actions, type Modal, type AdminActions } from './actions';
import { adminPaths, type Tab } from './routes';
import AdminWorkspace from './AdminWorkspace';
import OrderDetails from './OrderDetails';
import dynamic from 'next/dynamic';
import ChangePassword from './ChangePassword';
import Dialog from './Dialog';

// Load the editor only when an admin opens the product dialog.
const ProductEditor = dynamic(() => import('./ProductEditor'), {
  loading: () => <p className="bg-white p-5">Loading product editor…</p>,
});

// The route supplies already-rendered sections and a verified session.
export default function AdminPanel({
  tab,
  email,
  categories,
  period,
  today,
  children,
}: {
  tab: Tab;
  email: string;
  categories: { name: string; slug: string }[];
  period: number;
  today: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, startTransition] = useTransition();
  const [modal, show] = useState<Modal | null>(null);
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Cancel a previous notification timer when newer feedback arrives.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);
  const showToast: AdminActions['notify'] = (type, text) => setToast({ type, text });

  // Re-read the active server section without discarding local filter state.
  const refresh = () => startTransition(() => router.refresh());
  // Apply edits through the protected API before refreshing the server view.
  const change: AdminActions['change'] = async (url, method, message, body) => {
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      // Return to this section after an expired session is renewed.
      if (response.status === 401) {
        window.location.replace('/admin?next=' + adminPaths[tab]);
        return false;
      }
      const data = await response.json();
      if (!response.ok || !data.success) {
        showToast('error', data.message || 'Change could not be saved');
        return false;
      }
      showToast('success', message);
      refresh();
      return true;
    } catch {
      showToast('error', 'Could not save changes. Please try again.');
      return false;
    }
  };
  // Discard the current admin page after the server clears the cookie.
  const handleLogout = async () => {
    const result = await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
    if (!result?.ok) {
      showToast('error', 'Sign out failed. Please retry.');
      return;
    }
    window.location.replace('/admin');
  };
  const closeDialog = () => show(null);
  return (
    <Actions.Provider value={{ show, change, notify: showToast }}>
      {/* Toast Notification */}
      {!modal && toast && (
        <div
          role="status"
          className={`fixed top-4 right-4 left-4 sm:left-auto z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl border text-xs font-bold ${
            toast.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
              : 'bg-rose-50 text-rose-900 border-rose-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
      <AdminWorkspace
        tab={tab}
        email={email}
        period={period}
        today={today}
        refresh={refresh}
        loading={loading}
        logout={handleLogout}
        password={() => show({ kind: 'password' })}
        add={() => show({ kind: 'product' })}
      >
        {children}
      </AdminWorkspace>
      {modal && (
        <Dialog
          close={closeDialog}
          label={
            modal.kind === 'product'
              ? 'Product editor'
              : modal.kind === 'order'
                ? 'Order details'
                : 'Change password'
          }
        >
          {toast && (
            <p role="status" className="bg-white rounded-xl p-3 text-sm">
              {toast.text}
            </p>
          )}
          {modal.kind === 'product' && (
            <ProductEditor
              categories={categories}
              categorySlug={modal.categorySlug}
              product={modal.product}
              close={closeDialog}
            />
          )}
          {modal.kind === 'order' && <OrderDetails selectedOrder={modal.order} close={closeDialog} />}
          {modal.kind === 'password' && <ChangePassword closeDialog={closeDialog} />}
        </Dialog>
      )}
    </Actions.Provider>
  );
}
