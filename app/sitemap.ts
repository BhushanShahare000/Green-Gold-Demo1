import { MetadataRoute } from 'next';
import { getStore } from '@/lib/db';
import { publishedPosts } from '@/lib/contentStore';
import { SITE_URL } from '@/lib/seo';
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const store = getStore();
  const products = store.products;
  const posts = publishedPosts(store);

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: store.heritage.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Dynamic Product routes
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const blogRoutes = [
    { url: baseUrl + '/blog' },
    ...posts.map((post) => ({ url: baseUrl + '/blog/' + post.slug, lastModified: post.updatedAt })),
  ];
  return [...staticRoutes, ...blogRoutes, ...productRoutes];
}
