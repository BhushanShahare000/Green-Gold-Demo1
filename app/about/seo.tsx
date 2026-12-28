import { cache } from 'react';
import { getStore } from '@/lib/db';
import { SITE_URL, generateBreadcrumbJsonLd } from '@/lib/seo';
import type { Heritage } from '@/lib/heritage';
import type { Metadata } from 'next';

// Reuse one snapshot for metadata and visible copy within a request.
export const readHeritage = cache(() => getStore().heritage);
const url = SITE_URL + '/about';

export function heritageMetadata(page: Heritage): Metadata {
  const { seoTitle: title, seoDescription: description, gallery } = page;
  const images = gallery.map(({ src, alt }) => ({ url: new URL(src, SITE_URL).href, alt }));
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'Green Gold Organics', url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0]] },
  };
}

// Keep admin text as data even when it contains closing script tags.
export function HeritageSchema({ page }: { page: Heritage }) {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      url,
      name: page.heading,
      description: page.seoDescription,
      dateModified: page.updatedAt,
      image: page.gallery.map((item) => new URL(item.src, SITE_URL).href),
      about: { '@type': 'Organization', name: 'Green Gold Organics', url: SITE_URL },
    },
    generateBreadcrumbJsonLd([
      { name: 'Home', url: '/' },
      { name: 'Heritage', url: '/about' },
    ]),
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
