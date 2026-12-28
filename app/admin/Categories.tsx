'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Category } from '@/lib/types';
import { slugify } from '@/lib/content';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';
import ProductImage from './ProductImage';
import { action, card, field, muted, row, title, Empty } from './ui';

// Keep the slug stable when renaming a category unless the editor changes it explicitly.
function CategoryForm({ category, close }: { category: Partial<Category>; close: () => void }) {
  const { change } = useAdmin();
  const [name, setName] = useState(category.name ?? '');
  const [slug, setSlug] = useState(category.slug);
  const [image, setImage] = useState(category.image ?? '/images/products/chandan-pouch.jpg');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const description = new FormData(event.currentTarget).get('description');
    setSaving(true);
    const saved = await change('/api/categories', category.id ? 'PUT' : 'POST', 'Category saved', {
      id: category.id,
      name,
      slug: slug ?? slugify(name),
      image,
      description,
    });
    setSaving(false);
    if (saved) close();
  }
  return (
    <form onSubmit={save} className={card + ' mx-auto max-w-2xl p-5 sm:p-8 space-y-4'}>
      <h2 className={title}>{category.id ? 'Edit category' : 'New category'}</h2>
      <label className="grid gap-2">
        Category name
        <input
          required
          maxLength={90}
          className={field}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="grid gap-2">
        URL slug
        <input
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          maxLength={120}
          className={field}
          value={slug ?? slugify(name)}
          onChange={(e) => setSlug(e.target.value)}
        />
      </label>
      {category.id && (
        <p className={muted}>
          Changing the slug changes existing collection links. Assigned products move with the category.
        </p>
      )}
      <label className="grid gap-2">
        Description
        <textarea
          className={field}
          name="description"
          rows={3}
          maxLength={1000}
          defaultValue={category.description}
        />
      </label>
      <ProductImage
        label="Category image"
        image={image}
        onChange={setImage}
        uploadingImage={uploading}
        setUploadingImage={setUploading}
      />
      <div className="flex gap-2">
        <button className={action} disabled={saving || uploading}>
          Save category
        </button>
        <button type="button" className={field} onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}

// Start a new product with the selected collection already filled in.
export default function Categories({ categories }: { categories: Category[] }) {
  const [editing, setEditing] = useState<Partial<Category> | null>(null);
  const search = useSearch();
  const { show, change } = useAdmin();
  const visible = categories.filter((c) => search.matches(c.name, c.slug));
  if (editing)
    return (
      <CategoryForm
        category={editing}
        close={() => {
          setEditing(null);
          search.setQuery('');
        }}
      />
    );
  return (
    <>
      <div className="flex flex-wrap justify-between gap-3">
        <Filters search={search} tab="Categories" />
        <button className={action} onClick={() => setEditing({})}>
          <Plus size={16} />
          Add category
        </button>
      </div>
      <section className={card}>
        {!visible.length && <Empty>No matching categories.</Empty>}
        {visible.map((c) => (
          <div key={c.id} className={row}>
            <img src={c.image} alt="" className="h-14 w-14 object-cover rounded-lg" />
            <div className="flex-1 basis-48">
              <Link href={'/products?category=' + c.slug} className="font-bold hover:underline">
                {c.name}
              </Link>
              <p className={muted}>
                {c.itemCount} products · {c.slug}
              </p>
            </div>
            <button className={field} onClick={() => show({ kind: 'product', categorySlug: c.slug })}>
              Add product
            </button>
            <button className={field} onClick={() => setEditing(c)}>
              Edit
            </button>
            <button
              disabled={!!c.itemCount || categories.length === 1}
              title={c.itemCount ? 'Move products before deleting' : 'Delete category'}
              className="text-red-800 p-2"
              onClick={() => {
                if (confirm('Delete ' + c.name + '?'))
                  void change('/api/categories', 'DELETE', 'Category deleted', { id: c.id });
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
