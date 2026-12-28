import { getStore, saveStore } from './db';
import { field, image, ContentError } from './contentStore';
import { heritageFields, type Heritage } from './heritage';

// Validate the full page before publishing any changes.
export function saveHeritage(body: Partial<Heritage>) {
  const store = getStore();
  const page = { ...store.heritage };
  for (const [key, label, max] of heritageFields) {
    page[key] = field(body[key], label, max);
  }
  if (!Array.isArray(body.gallery) || body.gallery.length !== 3)
    throw new ContentError('Provide all three gallery images.');
  page.gallery = body.gallery.map((item) => ({
    src: image(item?.src),
    alt: field(item?.alt, 'image description', 200),
  }));
  page.updatedAt = new Date().toISOString();
  store.heritage = page;
  saveStore(store);
}
