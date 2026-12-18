import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { CollectionId } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  activeCollection: CollectionId | 'all';
  onChangeCollection: (collection: CollectionId | 'all') => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function CatalogSection({ activeCollection, onChangeCollection }: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = CATALOG_PRODUCTS.filter((item) => {
      if (activeCollection !== 'all' && item.collection !== activeCollection) {
        return false;
      }
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.colorTone.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.collectionLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return matched;
  }, [activeCollection, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-12 sm:py-16 lg:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E2D8]">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
              Seasonal Catalog · Unstitched &amp; Stitched
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] mt-1.5">
              {activeCollection === 'soilee-3pc'
                ? 'Soilee — Three Piece Embroidered'
                : activeCollection === 'vol2-2pc'
                ? 'Almeerah Premium — 2-Piece Vol-02'
                : 'Signature Lawn Collections'}
            </h2>
          </div>

          <p className="text-sm text-[#57534E] tabular-nums">
            Showing {filteredProducts.length} of {CATALOG_PRODUCTS.length} designs
          </p>
        </div>

        {/* Filter Tabs, Search & Sort Controls */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Segmented Collection Tabs */}
          <div
            role="tablist"
            aria-label="Filter by collection"
            className="flex items-center gap-1 p-1 bg-[#F3F1EC] border border-[#E6E2D8] rounded-lg overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'all'}
              onClick={() => onChangeCollection('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCollection === 'all'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              All Collections (20)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'soilee-3pc'}
              onClick={() => onChangeCollection('soilee-3pc')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCollection === 'soilee-3pc'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              Soilee 3-Piece (10)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCollection === 'vol2-2pc'}
              onClick={() => onChangeCollection('vol2-2pc')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCollection === 'vol2-2pc'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              2-Piece Vol-02 (10)
            </button>
          </div>

          {/* Search Input & Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search color, floral, or SKU..."
                aria-label="Search designs"
                className="w-full pl-9 pr-8 py-2.5 min-h-[42px] text-sm bg-white border border-[#E6E2D8] rounded-md text-[#18181B] placeholder:text-[#57534E]/70 focus:outline-none focus:border-[#14453D]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#18181B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-[#57534E] absolute left-3 pointer-events-none" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 min-h-[42px] text-sm bg-white border border-[#E6E2D8] rounded-md text-[#18181B] focus:outline-none focus:border-[#14453D] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-12 py-16 px-6 text-center bg-white border border-[#E6E2D8] rounded-lg">
            <p className="font-editorial text-2xl font-semibold text-[#18181B]">
              No matching designs found
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Try clearing your search filter or switching to All Collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onChangeCollection('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#14453D] text-white text-sm font-medium hover:bg-[#0E332D] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
