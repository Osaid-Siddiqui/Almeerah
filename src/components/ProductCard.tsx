import { Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPkr, getSuitPricing } from '../data/catalog';
import { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setSelectedProduct, wishlistIds, toggleWishlist } = useStore();
  const [imgFailed, setImgFailed] = useState(false);
  const isWishlisted = wishlistIds.includes(product.id);
  const pricing = getSuitPricing(product);

  return (
    <article className="group flex flex-col bg-white border border-[#E6E2D8] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Imagery */}
      <div className="relative aspect-[3/4] bg-[#F3F1EC] overflow-hidden">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          aria-label={`View details for ${product.name}`}
          className="block w-full h-full cursor-pointer text-left"
        >
          {!imgFailed ? (
            <img
              src={product.image}
              alt={`${product.name} — ${product.collectionLabel}`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${
                product.collection === 'soilee-3pc' ? 'object-top' : 'object-center'
              } transition-transform duration-500 group-hover:scale-[1.03]`}
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F1EC] to-[#E6E2D8]">
              <span
                className="w-8 h-8 rounded-full border border-[#18181B]/20 mb-3"
                style={{ backgroundColor: product.swatchHex }}
              />
              <p className="font-editorial text-lg font-semibold text-[#18181B]">{product.name}</p>
              <p className="text-xs text-[#57534E] mt-1">{product.sku}</p>
            </div>
          )}
        </button>

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[#E6E2D8] flex items-center justify-center text-[#18181B] hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-[#14453D] text-[#14453D]' : 'text-[#57534E]'
            }`}
          />
        </button>

        {/* Quick Add Overlay (Desktop hover) */}
        <div className="hidden sm:block absolute inset-x-3 bottom-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => addToCart(product, { stitching: 'unstitched' })}
            className="w-full py-2.5 px-4 rounded-md bg-[#14453D] text-white text-xs font-medium flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#0E332D] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Quick Add · Unstitched</span>
          </button>
        </div>
      </div>

      {/* Product Metadata (Clean unboxed typography, uniform field order) */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#57534E] uppercase tracking-wider">
            <span className="truncate">{product.pieceCount}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#14453D] font-semibold truncate">{pricing.discountPercent}% off</span>
          </div>

          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="mt-1.5 text-left block w-full cursor-pointer"
          >
            <h3 className="text-sm sm:text-base font-semibold text-[#18181B] leading-snug hover:text-[#14453D] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </button>

          <div className="mt-1.5 flex items-center gap-2 text-xs text-[#57534E]">
            <span
              className="w-3 h-3 rounded-full border border-black/15 shrink-0"
              style={{ backgroundColor: product.swatchHex }}
              aria-hidden="true"
            />
            <span className="truncate">{product.colorTone}</span>
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#E6E2D8] flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-[#57534E] line-through tabular-nums leading-none">
              {formatPkr(pricing.originalPricePkr)}
            </p>
            <p className="text-sm sm:text-[15px] font-semibold text-[#14453D] tabular-nums mt-0.5 leading-tight">
              {formatPkr(pricing.salePricePkr)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, { stitching: 'unstitched' })}
            className="sm:hidden inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[40px] rounded-md bg-[#14453D] text-white text-xs font-medium hover:bg-[#0E332D] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="hidden sm:inline-block text-xs font-medium text-[#14453D] hover:underline underline-offset-4 cursor-pointer"
          >
            View Suite
          </button>
        </div>
      </div>
    </article>
  );
}
