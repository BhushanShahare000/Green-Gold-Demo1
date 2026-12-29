'use client';
import { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { adminUrl, type Tab } from './routes';

// Keep credential state in the sign-in screen, separate from the store dashboard.
export default function SignIn({ tab }: { tab: Tab }) {
  const [reset, setReset] = useState(false);
  const [email, setEmail] = useState('admin@greengoldorganics.in');
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authFeedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Switching modes remounts the secret fields while retaining the email.
  function switchMode() {
    setVisible(false);
    setFeedback(null);
    setReset(!reset);
  }

  // Send the fields for the current flow and keep passwords out of component state.
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const endpoint = reset ? 'reset-password' : 'login';
    setBusy(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/' + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setFeedback({ type: 'error', text: result.message || 'Please try again.' });
        return;
      }
      // Recovery changes the password without creating a session.
      if (reset) {
        switchMode();
        setFeedback({ type: 'success', text: result.message || 'Password reset. Please sign in.' });
        return;
      }
      // Start a new request so the server verifies the new cookie.
      window.location.replace(adminUrl(tab));
    } catch {
      setFeedback({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setBusy(false);
    }
  }
  const input =
    'w-full px-3.5 py-2.5 rounded-xl border border-[#d8c7a3] bg-white text-[#16271b] focus:outline-none focus:border-[#c89b3c]';
  const caption = 'block font-bold text-[#16271b] mb-1';
  // Both flows share the branded frame and response message.
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-[#f7f2e8]">
      <div className="w-full max-w-md md:max-w-4xl grid md:grid-cols-2 bg-[#fcfbf7] border border-[#d8c7a3] rounded-3xl shadow-xl overflow-hidden">
        <div
          className="hidden md:flex flex-col justify-end p-10 min-h-[550px] bg-cover bg-center text-[#f5dfb0]"
          style={{
            backgroundImage:
              "linear-gradient(0deg, #11291def, transparent 85%),url('/images/products/chandan-box.jpg')",
          }}
        >
          <div className="uppercase tracking-[.3em] text-[10px] font-semibold">Green Gold Organics</div>
          <p className="font-serif text-5xl text-[#fcfbf7] mt-3">
            Store <em>management</em>
          </p>
        </div>
        <div className="p-6 sm:p-10 space-y-6 self-center">
          <div className="text-center space-y-2">
            <img src="/images/brand/logo.png" alt="" className="w-16 h-16 object-contain mx-auto" />
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#8f6a1e]">
              Green Gold Organics
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16271b]">
              {!reset ? 'Admin Sign In' : 'Reset Admin Password'}
            </h1>
            <p className="text-xs text-[#4a574d]">
              {!reset
                ? 'Sign in to manage products, images, orders, and enquiries.'
                : 'Enter your admin email and recovery key to set a new password.'}
            </p>
          </div>

          {authFeedback && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                authFeedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-rose-50 text-rose-900 border-rose-200'
              }`}
            >
              {authFeedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              )}
              <span>{authFeedback.text}</span>
            </div>
          )}

          <form onSubmit={submit} method="post" className="space-y-4 text-xs">
            <label className="block">
              <span className={caption}>Admin Email</span>
              <input
                required
                name="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@greengoldorganics.in"
                className={input}
              />
            </label>
            {reset ? (
              <div key="reset" className="space-y-4">
                <label className="block">
                  <span className={caption}>Recovery Key</span>
                  <input
                    required
                    name="recoveryKey"
                    type="password"
                    autoComplete="off"
                    placeholder="Enter ADMIN_RESET_KEY"
                    className={input}
                  />
                </label>
                <label className="block">
                  <span className={caption}>New Password</span>
                  <input
                    required
                    name="newPassword"
                    type="password"
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="Minimum 6 characters"
                    className={input}
                  />
                </label>
              </div>
            ) : (
              <div key="login">
                <label htmlFor="admin-password" className={caption}>
                  Password
                </label>
                <div className="relative">
                  <input
                    required
                    id="admin-password"
                    name="password"
                    type={visible ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter admin password"
                    className={input + ' pr-12 [&::-ms-reveal]:hidden'}
                  />
                  <button
                    type="button"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => setVisible(!visible)}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-xl text-[#8f6a1e] hover:text-[#16271b] focus-visible:ring-2 focus-visible:ring-[#c89b3c]"
                  >
                    {visible ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
                  </button>
                </div>
              </div>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-xl bg-[#16271b] hover:bg-[#1e3525] text-[#f5dfb0] border border-[#c89b3c]/50 font-bold text-xs uppercase tracking-wider shadow-md transition-all disabled:opacity-60"
            >
              {reset
                ? busy
                  ? 'Resetting...'
                  : 'Reset Password'
                : busy
                  ? 'Signing in...'
                  : 'Sign In to Admin'}
            </button>
            <div className="text-center pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={switchMode}
                className="text-xs font-semibold text-[#8f6a1e] hover:text-[#16271b] underline"
              >
                {reset ? 'Back to Sign In' : 'Forgot password? Reset with recovery key'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
