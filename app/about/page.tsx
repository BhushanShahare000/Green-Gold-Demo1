import { readHeritage, heritageMetadata, HeritageSchema } from './seo';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, CheckCircle2, Leaf } from 'lucide-react';
import TrustBadges from '@/components/TrustBadges';

export const dynamic = 'force-dynamic';
export function generateMetadata() {
  return heritageMetadata(readHeritage());
}
export default function AboutPage() {
  const page = readHeritage();
  return (
    <div className="space-y-14 sm:space-y-20 pb-20 bg-[#fcfbf7]">
      <HeritageSchema page={page} />
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#fdfcf9] via-[#fbf5e8] to-[#f4ead6] text-stone-900 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden border-b border-amber-200">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-900 bg-white px-4 py-1.5 rounded-full border border-amber-300 shadow-xs">
            {page.badge}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            {page.heading}
          </h1>
          <p className="whitespace-pre-line text-xs sm:text-sm text-stone-700 leading-relaxed max-w-2xl mx-auto">
            {page.intro}
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold tracking-widest uppercase text-gold-700">
              {page.missionLabel}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-noir-950">{page.missionTitle}</h2>
            <p className="whitespace-pre-line text-xs sm:text-sm text-gray-700 leading-relaxed">
              {page.history}
            </p>
            <p className="whitespace-pre-line text-xs sm:text-sm text-gray-700 leading-relaxed">
              {page.craft}
            </p>

            <ul className="pt-2 space-y-2.5">
              {page.highlights
                .split(/\r?\n/)
                .filter((line) => line.trim())
                .map((line, index) => (
                  <li key={index} className="flex items-center gap-2.5 text-xs font-semibold text-noir-950">
                    <CheckCircle2 aria-hidden className="w-4 h-4 shrink-0 text-emerald-700" />
                    {line}
                  </li>
                ))}
            </ul>
          </div>

          {/* Right Product Grid Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {page.gallery.map(({ src, alt }, i) => (
                <div
                  key={i}
                  className={
                    'relative rounded-2xl overflow-hidden border border-gold-800/40 shadow-xl group ' +
                    (i === 2 ? 'col-span-2 h-60' : i === 1 ? 'aspect-square mt-6' : 'aspect-square')
                  }
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={i === 2 ? '(min-width:1024px) 540px, 100vw' : '(min-width:1024px) 260px, 50vw'}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Harvesting Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-100/60 text-stone-900 border-2 border-amber-300 space-y-4 text-center shadow-xl">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 border border-amber-300 text-amber-800 mx-auto">
            <Leaf className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            {page.forestryTitle}
          </h2>
          <p className="whitespace-pre-line text-xs sm:text-sm text-stone-700 max-w-2xl mx-auto leading-relaxed">
            {page.forestry}
          </p>
          <div className="pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>{page.button}</span>
              <Sparkles className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <TrustBadges />
    </div>
  );
}
