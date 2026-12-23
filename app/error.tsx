'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Router Caught Error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-900 bg-amber-100 px-3 py-1 rounded-full mb-4">
        Temple Notice
      </span>
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 mb-3">
        A Temporary Disturbance Occurred
      </h1>
      <p className="text-sm text-stone-600 max-w-md mb-8">
        We are refreshing our sacred botanical repository. Please try again or return to the main store.
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-white hover:bg-amber-50 text-stone-800 border border-amber-300 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

