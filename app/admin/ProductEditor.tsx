import { useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '@/lib/types';

import { useAdmin } from './actions';
import ProductImage from './ProductImage';

// Keep the existing creation defaults separate from saved product fields.
const emptyProductForm = {
  name: '',
  categorySlug: '',
  stockCount: 0,
  price: 499,
  originalPrice: 649,
  defaultSize: '100g',
  image: '/images/products/chandan-pouch.jpg',
  shortDescription: '',
  inStock: true,
  featured: false,
};
const input =
  'w-full px-3 py-2 rounded-xl border border-[#d8c7a3] focus:outline-none focus:border-amber-500';
const caption = 'block font-bold text-stone-700 mb-1';

// Only editable fields belong in the update payload.
export default function ProductEditor({
  product: p,
  close,
  categories,
  categorySlug,
}: {
  product?: Product;
  close: () => void;
  categories: { name: string; slug: string }[];
  categorySlug?: string;
}) {
  const { change } = useAdmin();
  const editingProductId = p?.id;
  const [productForm, setProductForm] = useState(
    p
      ? {
          name: p.name,
          categorySlug: p.categorySlug,
          stockCount: p.stockCount,
          price: p.price,
          originalPrice: p.originalPrice,
          defaultSize: p.defaultSize,
          image: p.image,
          shortDescription: p.shortDescription,
          inStock: p.inStock,
          featured: Boolean(p.featured),
        }
      : { ...emptyProductForm, categorySlug: categorySlug ?? categories[0]?.slug ?? '' },
  );
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  // Merge partial edits so a completed image upload cannot undo edits made during the upload.
  function patch(fields: Partial<typeof emptyProductForm>) {
    setProductForm((prev) => ({ ...prev, ...fields }));
  }

  // Resolve the category slug and disable sales at zero units.
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        ...productForm,
        inStock: productForm.inStock && productForm.stockCount > 0,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice),
      };

      const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
      const method = editingProductId ? 'PUT' : 'POST';
      const saved = await change(
        url,
        method,
        editingProductId ? 'Product updated & saved' : 'New product added to catalog',
        payload,
      );
      if (saved) close();
    } finally {
      setSavingProduct(false);
    }
  };
  return (
    <div className="flex items-center justify-center [overflow-wrap:anywhere]">
      <form
        onSubmit={handleSaveProduct}
        className="bg-white rounded-3xl border border-amber-300 max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-amber-100 pb-3">
          <h3 className="font-serif text-xl font-extrabold text-stone-900">
            {editingProductId ? 'Edit Product' : 'Add New Organic Product'}
          </h3>
          <button
            type="button"
            onClick={close}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg hover:bg-[#f7f2e8] text-stone-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="sm:col-span-2">
            <span className={caption}>Product Name *</span>
            <input
              className={input}
              required
              value={productForm.name}
              onChange={(e) => patch({ name: e.target.value })}
              placeholder="e.g. Pure Mysore Chandan Powder"
            />
          </label>
          <label>
            <span className={caption}>Category</span>
            <select
              className={input}
              required
              value={productForm.categorySlug}
              onChange={(e) => patch({ categorySlug: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className={caption}>Default Size</span>
            <input
              className={input}
              value={productForm.defaultSize}
              onChange={(e) => patch({ defaultSize: e.target.value })}
              placeholder="100g / 250g / 15ml"
            />
          </label>
          <label>
            <span className={caption}>Selling Price (₹) *</span>
            <input
              className={input}
              required
              type="number"
              min={1}
              value={productForm.price}
              onChange={(e) => patch({ price: Number(e.target.value) })}
            />
          </label>
          <label>
            <span className={caption}>Original MRP (₹)</span>
            <input
              className={input}
              type="number"
              min={1}
              value={productForm.originalPrice}
              onChange={(e) => patch({ originalPrice: Number(e.target.value) })}
            />
          </label>
          <ProductImage
            image={productForm.image}
            onChange={(image) => patch({ image })}
            uploadingImage={uploadingImage}
            setUploadingImage={setUploadingImage}
          />
          <label className="sm:col-span-2">
            <span className={caption}>Short Description</span>
            <textarea
              className={input}
              rows={2}
              value={productForm.shortDescription}
              onChange={(e) => patch({ shortDescription: e.target.value })}
            />
          </label>
          <label className="sm:col-span-2 font-bold">
            Stock quantity
            <input
              required
              type="number"
              min="0"
              step="1"
              value={productForm.stockCount}
              onChange={(e) => patch({ stockCount: Number(e.target.value) })}
              className="mt-1 w-full px-3 py-2 rounded-xl border border-[#d8c7a3]"
            />
          </label>
          <label className="flex items-center gap-2 font-semibold text-stone-800 pt-1">
            <input
              type="checkbox"
              disabled={!productForm.stockCount}
              checked={productForm.inStock && productForm.stockCount > 0}
              onChange={(e) => patch({ inStock: e.target.checked })}
              className="rounded border-amber-300 text-amber-600"
            />
            In Stock
          </label>

          <label className="flex items-center gap-2 font-semibold text-stone-800 pt-1">
            <input
              type="checkbox"
              checked={productForm.featured}
              onChange={(e) => patch({ featured: e.target.checked })}
              className="rounded border-amber-300 text-amber-600"
            />
            Featured on Home
          </label>
        </div>

        <div className="pt-3 border-t border-amber-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={close}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={savingProduct || uploadingImage}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 shadow-md disabled:opacity-60"
          >
            {savingProduct ? 'Saving...' : editingProductId ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  );
}
