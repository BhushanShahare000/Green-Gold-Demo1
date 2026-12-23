import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-4">
        404 • Page Not Found
      </span>
      <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 mb-3">
        Sacred Essence Not Found
      </h1>
      <p className="text-sm text-stone-600 max-w-md mb-8">
        The sandalwood botanical page you are seeking has been moved or does not exist. Explore our authentic Mysore Chandan creations.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
      >
        Return to Home Sanctuary
      </Link>
    </div>
  );
}

