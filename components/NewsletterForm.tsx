'use client';

import React, { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  if (subscribed) {
    return (
      <div className="mt-6 p-4 rounded-xl bg-white border-2 border-emerald-400 text-emerald-950 text-xs font-semibold max-w-md mx-auto shadow-sm">
        ✨ Welcome to the Green Gold Organics Sanctuary! Use coupon code <span className="underline font-bold text-amber-700">CHANDAN10</span> at checkout for 10% off your sandalwood order.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email for private offers"
        className="flex-1 px-4 py-3 rounded-xl text-xs text-stone-900 bg-white border border-amber-300 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-500 placeholder-stone-400 shadow-sm"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex-shrink-0"
      >
        Get 10% Off
      </button>
    </form>
  );
}
