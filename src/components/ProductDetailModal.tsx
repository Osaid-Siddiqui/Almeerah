import { Check, Heart, Minus, Plus, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatPkr, getSuitPricing } from '../data/catalog';
import { GarmentSize, StitchingType } from '../types/store';

const SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];

export function ProductDetailModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const [stitching, setStitching] = useState<StitchingType>('unstitched');
  const [size, setSize] = useState<GarmentSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setStitching('unstitched');
    setSize('M');
    setQuantity(1);
    setZoomed(false);
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const isWishlisted = wishlistIds.includes(selectedProduct.id);
  const pricing = getSuitPricing(selectedProduct);
  const surcharge = stitching === 'stitched' ? selectedProduct.stitchedSurchargePkr : 0;
  const originalUnitPrice = pricing.originalPricePkr + surcharge;
  const unitPrice = pricing.salePricePkr + surcharge;

  const handleAdd = () => {
    addToCart(selectedProduct, {
      stitching,
      size: stitching === 'stitched' ? size : undefined,
      quantity,
      openDrawer: true,
    });
    setSelectedProduct(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => setSelectedProduct(null)}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full sm:max-w-4xl max-h-[92vh] bg-[#FAF9F6] border border-[#E6E2D8] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top Close Header on Mobile */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#E6E2D8] bg-white shrink-0">
          <p className="text-xs font-medium uppercase tracking-wider text-[#57534E] truncate">
            {selectedProduct.collectionLabel} · {selectedProduct.sku}
          </p>
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
            aria-label="Close product details"
            className="w-10 h-10 -mr-2 flex items-center justify-center rounded-md text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12">
          {/* Left Image Gallery */}
          <div className="md:col-span-6 bg-[#F3F1EC] relative">
            <div className="aspect-[3/4] w-full overflow-hidden relative">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                onClick={() => setZoomed((z) => !z)}
                className={`w-full h-full object-cover ${
                  selectedProduct.collection === 'soilee-3pc' ? 'object-top' : 'object-center'
                } transition-transform duration-300 cursor-zoom-in ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-white/90 border border-[#E6E2D8] text-xs font-medium text-[#18181B] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{zoomed ? 'Reset Zoom' : 'Inspect Fabric'}</span>
              </button>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between bg-[#FAF9F6]">
            <div className="space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2
                    id="product-modal-title"
                    className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18181B] leading-tight"
                  >
                    {selectedProduct.name}
                  </h2>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    aria-label="Save to wishlist"
                    className="w-10 h-10 shrink-0 rounded-full border border-[#E6E2D8] bg-white flex items-center justify-center hover:border-[#18181B]/30 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-[#14453D] text-[#14453D]' : 'text-[#57534E]'
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
                  <p className="text-xl font-semibold text-[#14453D] tabular-nums">
                    {formatPkr(unitPrice)}
                  </p>
                  <p className="text-sm text-[#57534E] line-through tabular-nums">
                    {formatPkr(originalUnitPrice)}
                  </p>
                  <span className="text-xs font-semibold text-[#14453D]">
                    · {pricing.discountPercent}% off (Save {formatPkr(pricing.discountAmountPkr)})
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-xs text-[#57534E]">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedProduct.swatchHex }}
                  />
                  <span>{selectedProduct.colorTone}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProduct.manufacturer}</span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#57534E]">
                {selectedProduct.description}
              </p>

              {/* Stitching Option Selector */}
              <div className="pt-2 border-t border-[#E6E2D8]">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-2.5">
                  Format &amp; Tailoring
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStitching('unstitched')}
                    className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                      stitching === 'unstitched'
                        ? 'border-[#14453D] bg-white ring-1 ring-[#14453D]'
                        : 'border-[#E6E2D8] bg-white/60 hover:bg-white'
                    }`}
                  >
                    <p className="text-sm font-medium text-[#18181B]">Unstitched</p>
                    <p className="text-xs tabular-nums mt-0.5 flex items-center gap-1.5">
                      <span className="font-semibold text-[#14453D]">
                        {formatPkr(pricing.salePricePkr)}
                      </span>
                      <span className="line-through text-[#57534E]">
                        {formatPkr(pricing.originalPricePkr)}
                      </span>
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStitching('stitched')}
                    className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                      stitching === 'stitched'
                        ? 'border-[#14453D] bg-white ring-1 ring-[#14453D]'
                        : 'border-[#E6E2D8] bg-white/60 hover:bg-white'
                    }`}
                  >
                    <p className="text-sm font-medium text-[#18181B]">Custom Stitched</p>
                    <p className="text-xs text-[#57534E] tabular-nums mt-0.5">
                      {formatPkr(pricing.salePricePkr + selectedProduct.stitchedSurchargePkr)} total
                    </p>
                  </button>
                </div>
              </div>

              {/* Size Selector (only when Custom Stitched) */}
              {stitching === 'stitched' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-2">
                    Select Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSize(sz)}
                        className={`min-w-[44px] h-10 px-3 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                          size === sz
                            ? 'bg-[#14453D] text-white border-[#14453D]'
                            : 'bg-white text-[#18181B] border-[#E6E2D8] hover:border-[#18181B]/40'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Desktop Add to Bag */}
              <div className="flex items-center gap-3 pt-1">
                <div className="inline-flex items-center border border-[#E6E2D8] bg-white rounded-md">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 px-5 rounded-md bg-[#14453D] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#0E332D] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag · {formatPkr(unitPrice * quantity)}</span>
                </button>
              </div>

              {/* Package Contents */}
              <div className="pt-4 border-t border-[#E6E2D8]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-2">
                  Package Contents
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#57534E]">
                  {selectedProduct.packageContents.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#14453D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Care Instructions */}
              <div className="pt-4 border-t border-[#E6E2D8]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-2">
                  Care Instructions
                </p>
                <ul className="space-y-1 text-xs text-[#57534E]">
                  {selectedProduct.careInstructions.map((rule) => (
                    <li key={rule}>· {rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
