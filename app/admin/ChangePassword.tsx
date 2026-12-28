import { useState } from 'react';
import { X } from 'lucide-react';
import { useAdmin } from './actions';

// Keep both password fields local so closing the dialog clears them.
export default function ChangePassword({ closeDialog }: { closeDialog: () => void }) {
  const { notify: showToast } = useAdmin();
  const [currentPassword, setCurrentPassword] = useState('');
  const [nextPassword, setNextPassword] = useState('');
  const [changingPw, setChangingPw] = useState(false);
  // Require the current password for a signed-in password change.
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPw(true);
    try {
      const res = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword: nextPassword }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('success', 'Password updated successfully');
        closeDialog();
      } else {
        showToast('error', data.message || 'Failed to update password');
      }
    } catch {
      showToast('error', 'Network error updating password');
    } finally {
      setChangingPw(false);
    }
  };
  return (
    <div className="flex items-center justify-center [overflow-wrap:anywhere]">
      <form
        onSubmit={handleChangePassword}
        className="bg-[#fcfbf7] rounded-3xl border border-[#d8c7a3] max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"
      >
        <div className="flex items-center justify-between border-b border-[#e6dac3] pb-3">
          <h3 className="font-serif text-xl font-bold text-[#16271b]">Change Admin Password</h3>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg hover:bg-[#f7f2e8] text-stone-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div>
          <label htmlFor="admin-field-11" className="block font-bold text-[#16271b] mb-1">
            Current Password
          </label>
          <input
            id="admin-field-11"
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[#d8c7a3] bg-white focus:outline-none focus:border-[#c89b3c]"
          />
        </div>
        <div>
          <label htmlFor="admin-field-12" className="block font-bold text-[#16271b] mb-1">
            New Password (min 6 chars)
          </label>
          <input
            id="admin-field-12"
            type="password"
            required
            minLength={6}
            value={nextPassword}
            onChange={(e) => setNextPassword(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[#d8c7a3] bg-white focus:outline-none focus:border-[#c89b3c]"
          />
        </div>
        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={closeDialog}
            className="px-4 py-2 rounded-xl font-bold text-stone-600 hover:bg-stone-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={changingPw}
            className="px-5 py-2 rounded-xl font-bold bg-[#16271b] text-[#f5dfb0] border border-[#c89b3c]/50 hover:bg-[#1e3525] disabled:opacity-60"
          >
            {changingPw ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </form>
    </div>
  );
}
