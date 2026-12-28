import { getStore } from '@/lib/db';
import { countedCategories } from '@/lib/contentStore';
import ProductGrid from './ProductGrid';
export const dynamic = 'force-dynamic';

// Reset local filters when a navigation link changes the search or category.
export default function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const store = getStore();
  const categories = countedCategories(store);
  const category = categories.find((c) => c.slug === searchParams.category)?.slug ?? 'all';
  const search = typeof searchParams.search === 'string' ? searchParams.search : '';
  return (
    <ProductGrid
      key={category + ':' + search}
      categories={categories}
      catalogProducts={store.products}
      initialCategory={category}
      initialSearch={search}
    />
  );
}
