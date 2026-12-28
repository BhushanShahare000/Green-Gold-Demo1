import { randomUUID } from 'node:crypto';
import { getStore, saveStore } from './db';
import { slugify, type Article } from './content';
import type { Category } from './types';

// Invalid admin input should be actionable without exposing filesystem errors.
export class ContentError extends Error {}
export function field(value: unknown, label: string, max: number, required = true) {
  if (typeof value !== 'string' || (required && !value.trim()) || value.trim().length > max)
    throw new ContentError('Check ' + label + ' (maximum ' + max + ' characters).');
  return value.trim();
}

export function image(value: unknown) {
  const url = field(value, 'image URL', 2048);
  // Match the image hosts configured in next.config.js.
  if (/^\/images\/[a-z\d_./-]+$/i.test(url) && !url.includes('..')) return url;
  if (/^https:\/\/(images\.unsplash\.com|placehold\.co|greengoldorganics\.in)\//i.test(url)) return url;
  throw new ContentError('Upload an image or use a supported image URL.');
}

function slug(value: unknown) {
  const result = field(value, 'URL slug', 120);
  if (result !== slugify(result) || result === 'all')
    throw new ContentError('Use a unique lowercase URL slug with letters, digits and hyphens.');
  return result;
}

// Derive product counts at read time so reassignment and deletion never leave stale totals.
export function countedCategories(store = getStore()) {
  const counts = new Map<string, number>();
  for (const product of store.products)
    counts.set(product.categorySlug, (counts.get(product.categorySlug) ?? 0) + 1);
  return store.categories.map((c) => ({ ...c, itemCount: counts.get(c.slug) ?? 0 }));
}

// Keep each product's category label and slug in sync during renames.
export function saveCategory(body: Partial<Category>, method: string) {
  const store = getStore();
  const old = store.categories.find((c) => c.id === body.id);
  if (method !== 'POST' && !old) throw new ContentError('Category not found.');
  if (method === 'DELETE') {
    if (store.products.some((p) => p.categorySlug === old?.slug))
      throw new ContentError('Move this category’s products before deleting it.');
    if (store.categories.length <= 1) throw new ContentError('Keep at least one product category.');
    store.categories = store.categories.filter((c) => c.id !== body.id);
  } else {
    const category = {
      id: method === 'POST' ? randomUUID() : old!.id,
      name: field(body.name, 'name', 90),
      slug: slug(body.slug),
      image: image(body.image),
      description: field(body.description ?? '', 'description', 1000, false),
      itemCount: 0,
    };
    if (
      store.categories.some(
        (c) =>
          c.id !== category.id &&
          (c.slug === category.slug || c.name.toLowerCase() === category.name.toLowerCase()),
      )
    )
      throw new ContentError('That category name or slug is already used.');
    if (method === 'POST') store.categories.push(category);
    else {
      for (const p of store.products)
        if (p.categorySlug === old!.slug) {
          p.category = category.name;
          p.categorySlug = category.slug;
        }
      Object.assign(old!, category);
    }
  }
  saveStore(store);
}

// Match products to an existing category, even when a stale form submits an old label.
export function resolveCategory(body: { categorySlug?: string; category?: string }) {
  const { categories } = getStore();
  return categories.find((c) =>
    body.categorySlug ? c.slug === body.categorySlug : c.name === body.category,
  );
}

// Public pages use only published articles, with the latest publication first.
export function publishedPosts(store = getStore()) {
  return store.posts
    .filter((p) => p.published)
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
}

export function saveArticle(body: Partial<Article>, method: string) {
  const store = getStore();
  const old = store.posts.find((p) => p.id === body.id);
  if (method !== 'POST' && !old) throw new ContentError('Article not found.');
  if (method === 'DELETE') {
    store.posts = store.posts.filter((p) => p.id !== body.id);
    saveStore(store);
    return;
  }
  const id = method === 'POST' ? randomUUID() : old!.id;
  const url = slug(body.slug);
  if (store.posts.some((p) => p.id !== id && p.slug === url))
    throw new ContentError('This article URL is already used.');
  const published = body.published === true;
  const now = new Date().toISOString();
  if (!Array.isArray(body.sections) || body.sections.length > 50 || (published && !body.sections.length))
    throw new ContentError('Add up to 50 article sections.');
  // Plain text sections are rendered by React without accepting raw HTML.
  const sections = body.sections.map((part): [string, string] => {
    if (!Array.isArray(part)) throw new ContentError('Invalid article section.');
    return [
      field(part[0], 'section heading', 180, published),
      field(part[1], 'section text', 12000, published),
    ];
  });
  const post: Article = {
    id,
    slug: url,
    published,
    updatedAt: now,
    publishedAt: published ? (old?.published ? old.publishedAt : now) : undefined,
    title: field(body.title, 'title', 180),
    category: field(body.category, 'topic', 80, published),
    intro: field(body.intro, 'introduction', 1500, published),
    image: image(body.image),
    alt: field(body.alt, 'image description', 250, published),
    sections,
    seoTitle: field(body.seoTitle ?? '', 'SEO title', 150, false),
    seoDescription: field(body.seoDescription ?? '', 'SEO description', 350, false),
  };
  if (method === 'POST') store.posts.unshift(post);
  else Object.assign(old!, post);
  saveStore(store);
}
