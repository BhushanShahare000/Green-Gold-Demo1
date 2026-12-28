// Shared editorial fields. Keep drafts on the server until an authenticated admin requests them.
export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  intro: string;
  image: string;
  alt: string;
  sections: [string, string][];
  seoTitle: string;
  seoDescription: string;
  published: boolean;
  updatedAt?: string;
  publishedAt?: string;
}

// Generate readable URLs while leaving the final choice with the editor.
export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
