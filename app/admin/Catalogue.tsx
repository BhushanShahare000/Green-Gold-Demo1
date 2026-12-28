'use client';
import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Product } from '@/lib/types';
import { card, title, muted, row, field, money, available, low, Empty } from './ui';
import { useAdmin } from './actions';
import Filters, { useSearch } from './Filters';

// Products and inventory share the editor, product rows and stock filters.
export default function Catalogue({
  products,
  tab,
}: {
  products: Product[];
  tab: 'Products' | 'Inventory';
}) {
  const { change, show } = useAdmin();
  const search = useSearch();
  const { matches } = search;
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  function clearFilters() {
    search.setQuery('');
    setStock('');
    setCategory('');
  }
  // Only the inventory view prioritizes unavailable and low-quantity products.
  const inventory = products.filter(
    (p) =>
      matches(p.name, p.sku, p.category) &&
      (!category || p.category === category) &&
      (!stock || (stock === 'Low stock' ? low(p) : stock === 'Unavailable' ? !available(p) : available(p))),
  );
  if (tab === 'Inventory')
    inventory.sort((a, b) => Number(available(a)) - Number(available(b)) || a.stockCount - b.stockCount);
  // Pause sales without altering the stored unit count.
  function toggle(product: Product) {
    const inStock = !product.inStock;
    void change(
      '/api/products/' + product.id,
      'PUT',
      product.name + (inStock ? ' marked In Stock' : ' marked Out of Stock'),
      { inStock },
    );
  }
  // Confirm the named product before sending the permanent deletion.
  function remove(product: Product) {
    if (confirm('Delete "' + product.name + '" from store catalog?'))
      void change('/api/products/' + product.id, 'DELETE', 'Product deleted');
  }
  return (
    <>
      {tab === 'Inventory' && (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ['All units', products.reduce((count, p) => count + p.stockCount, 0), ''],
            ['Available', products.filter(available).length, 'Available'],
            ['Low stock', products.filter(low).length, 'Low stock'],
            ['Unavailable', products.filter((p) => !available(p)).length, 'Unavailable'],
          ].map(([name, value, filter]) => (
            <button
              key={name}
              className={card + ' text-left p-4 ' + (stock === filter ? 'ring-1 ring-[#b68935]' : '')}
              aria-pressed={stock === filter}
              onClick={() => {
                clearFilters();
                setStock(String(filter));
              }}
            >
              <span className={muted}>{name}</span>
              <strong className="block text-2xl mt-2">{value}</strong>
            </button>
          ))}
        </section>
      )}
      <Filters tab={tab} search={search} filtered={!!(category || stock)} reset={clearFilters}>
        <select
          className={field}
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {Array.from(new Set(products.map((p) => p.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          className={field}
          aria-label="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        >
          <option value="">All stock</option>
          <option>Available</option>
          <option>Low stock</option>
          <option>Unavailable</option>
        </select>
      </Filters>
      <section className={card}>
        <div className="p-5">
          <h2 className={title}>{inventory.length} products</h2>
          <p className={muted}>Low stock means 1–10 units. Edit a product to change its quantity.</p>
        </div>
        {!inventory.length && <Empty>No matching products.</Empty>}
        {inventory.map((p) => (
          <div key={p.id} className={row}>
            <img className="h-14 w-14 rounded-lg object-cover bg-[#f7f2e8]" src={p.image} alt="" />
            <div className="flex-1 basis-44">
              <b>{p.name}</b>
              <p className={muted}>
                {p.sku} · {p.defaultSize}
              </p>
              <p className={muted}>{p.category}</p>
            </div>
            <div className="w-24">
              <b>{money(p.price)}</b>
              <p className={muted}>{p.stockCount} units</p>
            </div>
            <button
              className={
                'text-xs font-semibold p-2 rounded-lg ' +
                (!available(p)
                  ? 'text-red-800 bg-red-50'
                  : low(p)
                    ? 'text-amber-900 bg-amber-50'
                    : 'bg-emerald-50 text-emerald-900')
              }
              disabled={!p.stockCount}
              aria-label={(available(p) ? 'Mark unavailable: ' : 'Mark available: ') + p.name}
              title="Toggle availability"
              onClick={() => toggle(p)}
            >
              {!available(p) ? 'Unavailable' : low(p) ? 'Low stock' : 'Available'}
            </button>
            <div className="flex gap-1">
              <button
                className={field}
                aria-label={'Edit ' + p.name}
                onClick={() => show({ kind: 'product', product: p })}
              >
                <Pencil size={15} />
              </button>
              <button
                className="p-2 text-red-800"
                aria-label={'Delete ' + p.name}
                onClick={() => remove(p)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
