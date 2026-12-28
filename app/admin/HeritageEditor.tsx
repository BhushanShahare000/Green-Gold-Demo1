'use client';
import { useState } from 'react';
import { heritageFields, type Heritage } from '@/lib/heritage';
import { useAdmin } from './actions';
import ProductImage from './ProductImage';
import { card, field, action, title, muted } from './ui';

// Group related fields while preserving the order of the public page.
const groups = [
  ['Introduction', ['badge', 'heading', 'intro']],
  ['Our story', ['missionLabel', 'missionTitle', 'history', 'craft', 'highlights']],
  ['Sustainability', ['forestryTitle', 'forestry', 'button']],
  ['Search and social sharing', ['seoTitle', 'seoDescription']],
] as const;

export default function HeritageEditor({ initial }: { initial: Heritage }) {
  const [page, setPage] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { change } = useAdmin();

  // Each image has its own description for visitors using screen readers.
  function updateImage(index: number, patch: Partial<Heritage['gallery'][number]>) {
    setPage((current) => ({
      ...current,
      gallery: current.gallery.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    }));
  }

  async function publish(event: React.FormEvent) {
    event.preventDefault();
    if (saving || uploading) return;
    setSaving(true);
    try {
      await change('/api/admin/heritage', 'PUT', 'Heritage published', page);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={publish} className="space-y-5 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={muted}>Publishing updates the storefront immediately.</p>
        <a href="/about" target="_blank" rel="noopener" className="font-bold underline text-[#805b17]">
          View live page ↗
        </a>
      </div>
      <fieldset disabled={saving} className="space-y-5 min-w-0">
        {groups.map(([name, keys]) => (
          <section key={name} className={card + ' p-5 space-y-4'}>
            <h2 className={title}>{name}</h2>
            {keys.map((key) => {
              const [, label, max] = heritageFields.find(([id]) => id === key)!;
              const props = {
                required: true,
                maxLength: max,
                value: page[key],
                className: field + ' block w-full mt-2',
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setPage({ ...page, [key]: e.target.value }),
              };
              return (
                <label key={key} className="block font-bold">
                  {label}
                  {max >= 200 ? <textarea {...props} rows={max > 1000 ? 5 : 3} /> : <input {...props} />}
                </label>
              );
            })}
            {name === 'Search and social sharing' && (
              <div className="rounded-xl bg-[#faf7ef] p-4 space-y-1 break-words">
                <p className={muted}>
                  Search preview · {(page.seoTitle + ' | Green Gold Organics').length} title characters
                  including brand · {page.seoDescription.length} description characters
                </p>
                <p className="text-xs text-emerald-900">greengoldorganics.in/about</p>
                <p className="text-lg text-indigo-900">{page.seoTitle} | Green Gold Organics</p>
                <p className="text-stone-700">{page.seoDescription}</p>
              </div>
            )}
          </section>
        ))}
        <section className={card + ' p-5 space-y-4'}>
          <h2 className={title}>Photo gallery</h2>
          <p className={muted}>
            The first photo is also used for social sharing. The third photo spans both columns.
          </p>
          <div className="grid xl:grid-cols-3 gap-5">
            {page.gallery.map((item, i) => (
              <div className="min-w-0 space-y-3" key={i}>
                <ProductImage
                  label={'Photo ' + (i + 1)}
                  image={item.src}
                  onChange={(src) => updateImage(i, { src })}
                  uploadingImage={uploading}
                  setUploadingImage={setUploading}
                />
                <label className="block font-bold">
                  Photo {i + 1} alt text
                  <input
                    required
                    maxLength={200}
                    className={field + ' block w-full mt-2'}
                    value={item.alt}
                    onChange={(e) => updateImage(i, { alt: e.target.value })}
                  />
                </label>
              </div>
            ))}
          </div>
        </section>
      </fieldset>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          disabled={saving || uploading}
          onClick={() => setPage(initial)}
          className={field}
        >
          Discard edits
        </button>
        <button disabled={saving || uploading} className={action}>
          {saving ? 'Publishing…' : 'Publish changes'}
        </button>
      </div>
    </form>
  );
}
