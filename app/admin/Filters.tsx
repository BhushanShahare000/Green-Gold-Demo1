import { useState } from 'react';
import { Search } from 'lucide-react';
import { field } from './ui';
import type { Tab } from './routes';

// Each section keeps its own private search text out of the URL.
export function useSearch() {
  const [query, setQuery] = useState('');
  const matches = (...values: unknown[]) =>
    values.join(' ').toLowerCase().includes(query.trim().toLowerCase());
  return { query, setQuery, matches };
}

// Share keyboard search and reset while allowing section-specific filters.
export default function Filters({
  tab,
  search,
  children,
  filtered = false,
  reset,
}: {
  tab: Tab;
  search: ReturnType<typeof useSearch>;
  children?: React.ReactNode;
  filtered?: boolean;
  reset?: () => void;
}) {
  const { query, setQuery } = search;
  const catalogue = tab === 'Products' || tab === 'Inventory';
  function clearFilters() {
    setQuery('');
    reset?.();
  }
  return (
    <div className="flex flex-wrap gap-2">
      <label className={field + ' flex items-center gap-2 flex-1 basis-56'}>
        <Search size={16} />
        <input
          type="search"
          className="w-full min-w-0"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={catalogue ? 'Search product, SKU or category' : 'Search ' + tab.toLowerCase()}
          aria-label={'Search ' + tab}
        />
      </label>
      {children}
      {(query || filtered) && (
        <button className={field} onClick={clearFilters}>
          Clear filters
        </button>
      )}
    </div>
  );
}
