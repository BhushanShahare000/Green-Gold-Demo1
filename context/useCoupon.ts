import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Keep only the code in storage. A discount belongs to one cart subtotal and route.
export function useCoupon(subtotal: number) {
  const pathname = usePathname();
  const [code, setCode] = useState('');
  const [quote, setQuote] = useState<{ subtotal: number; pathname: string; discount: number } | null>(null);
  const [couponError, setError] = useState('');
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    setCode(localStorage.getItem('greengold_coupon') || localStorage.getItem('indoherbals_coupon') || '');
  }, []);

  function removeCoupon() {
    setCode('');
    setQuote(null);
    setError('');
    localStorage.removeItem('greengold_coupon');
    localStorage.removeItem('indoherbals_coupon');
  }

  function applyCoupon(input: string) {
    removeCoupon();
    setCode(input.trim().toUpperCase());
    setRevision((n) => n + 1);
  }

  // Cancel outdated requests when quantities change or the shopper leaves the page.
  useEffect(() => {
    if (!code) return;
    const controller = new AbortController();
    const refresh = () => {
      setQuote(null);
      setRevision((n) => n + 1);
    };
    window.addEventListener('focus', refresh);
    async function verify() {
      try {
        const response = await fetch('/api/coupons', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, subtotal }),
          signal: controller.signal,
        });
        const result = await response.json();
        if (controller.signal.aborted) return;
        if (!response.ok || !result.success) {
          removeCoupon();
          setError(result.message || 'Unable to apply coupon.');
          return;
        }
        localStorage.setItem('greengold_coupon', code);
        setQuote({ subtotal, pathname, discount: result.discountAmount });
      } catch {
        if (!controller.signal.aborted) {
          removeCoupon();
          setError('Could not verify this coupon. Please apply it again.');
        }
      }
    }
    verify();
    return () => {
      controller.abort();
      window.removeEventListener('focus', refresh);
    };
  }, [code, subtotal, pathname, revision]);

  const valid = quote?.subtotal === subtotal && quote.pathname === pathname;
  return {
    applyCoupon,
    removeCoupon,
    couponChecking: !!code && !valid,
    couponError,
    appliedCoupon: valid ? code : null,
    discount: valid ? quote.discount : 0,
  };
}
