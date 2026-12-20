import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, CATALOG_PRODUCTS, formatPkr, getSuitPricing } from '../data/catalog';
import { CollectionId } from '../types/store';

interface HeroProps {
  onSelectCollection: (collection: CollectionId | 'all') => void;
}

export function Hero({ onSelectCollection }: HeroProps) {
  const { setSelectedProduct } = useStore();
  const featuredSoilee = CATALOG_PRODUCTS[2]; // Emerald Forest & Antique Gold
  const featuredVol2 = CATALOG_PRODUCTS[10]; // Teal Lotus & Damask Border
  const soileePricing = getSuitPricing(featuredSoilee);
  const vol2Pricing = getSuitPricing(featuredVol2);

  const handleBrowse = (collection: CollectionId) => {
    onSelectCollection(collection);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="border-b border-[#E6E2D8] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <img
                src={BRAND_INFO.logoPrimary}
                alt="Almeerah Official Brand Mark"
                className="h-14 sm:h-16 w-auto object-contain mb-6"
                referrerPolicy="no-referrer"
              />

              <p className="text-xs font-medium tracking-widest uppercase text-[#57534E] mb-3">
                Soilee Three Piece Embroidered · 2-Piece Vol-02
              </p>

              <h1
                className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#18181B] leading-[1.08] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Schiffli Boring Lawn &amp; Printed Heritage Suites
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#57534E] max-w-xl">
                Crafted by City Collection, S.I.T.E. Karachi. Discover our signature Soilee 3-piece
                embroidered lawn collection at{' '}
                <span className="line-through tabular-nums text-[#57534E]/80">
                  {formatPkr(soileePricing.originalPricePkr)}
                </span>{' '}
                <span className="font-semibold text-[#14453D] tabular-nums">
                  {formatPkr(soileePricing.salePricePkr)}
                </span>{' '}
                ({soileePricing.discountPercent}% off) and the Almeerah Premium 2-Piece Printed Vol-02 at{' '}
                <span className="line-through tabular-nums text-[#57534E]/80">
                  {formatPkr(vol2Pricing.originalPricePkr)}
                </span>{' '}
                <span className="font-semibold text-[#14453D] tabular-nums">
                  {formatPkr(vol2Pricing.salePricePkr)}
                </span>{' '}
                ({vol2Pricing.discountPercent}% off).
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleBrowse('soilee-3pc')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-md bg-[#14453D] text-white text-sm font-medium hover:bg-[#0E332D] transition-colors cursor-pointer"
                >
                  <span>Explore Soilee 3-Piece</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleBrowse('vol2-2pc')}
                  className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] rounded-md border border-[#18181B]/20 bg-white text-[#18181B] text-sm font-medium hover:border-[#18181B]/50 transition-colors cursor-pointer"
                >
                  Shop 2-Piece Vol-02
                </button>
              </div>
            </div>

            {/* Quiet Proof Strip */}
            <div className="mt-10 pt-6 border-t border-[#E6E2D8] grid grid-cols-3 gap-4">
              <div>
                <p className="text-lg sm:text-xl font-semibold text-[#18181B] tabular-nums">20</p>
                <p className="text-xs text-[#57534E] mt-0.5">Original Designs</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold text-[#18181B]">Unstitched</p>
                <p className="text-xs text-[#57534E] mt-0.5">&amp; Custom Tailoring</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold text-[#18181B]">Karachi</p>
                <p className="text-xs text-[#57534E] mt-0.5">S.I.T.E. Craftsmanship</p>
              </div>
            </div>
          </div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
            <button
              type="button"
              onClick={() => setSelectedProduct(featuredSoilee)}
              className="group relative overflow-hidden rounded-lg bg-[#F3F1EC] border border-[#E6E2D8] text-left cursor-pointer aspect-[3/4] lg:aspect-auto lg:h-full min-h-[280px]"
            >
              <img
                src={featuredSoilee.image}
                alt={featuredSoilee.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                <p className="text-[11px] uppercase tracking-wider text-white/80">
                  Soilee · 3-Piece · {soileePricing.discountPercent}% off
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug mt-0.5">
                  {featuredSoilee.name}
                </p>
                <p className="text-xs sm:text-sm tabular-nums mt-0.5 flex items-center gap-2">
                  <span className="font-semibold text-white">
                    {formatPkr(soileePricing.salePricePkr)}
                  </span>
                  <span className="line-through text-white/70">
                    {formatPkr(soileePricing.originalPricePkr)}
                  </span>
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedProduct(featuredVol2)}
              className="group relative overflow-hidden rounded-lg bg-[#F3F1EC] border border-[#E6E2D8] text-left cursor-pointer aspect-[3/4] lg:aspect-auto lg:h-full min-h-[280px]"
            >
              <img
                src={featuredVol2.image}
                alt={featuredVol2.name}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                <p className="text-[11px] uppercase tracking-wider text-white/80">
                  Vol-02 · 2-Piece · {vol2Pricing.discountPercent}% off
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug mt-0.5">
                  {featuredVol2.name}
                </p>
                <p className="text-xs sm:text-sm tabular-nums mt-0.5 flex items-center gap-2">
                  <span className="font-semibold text-white">
                    {formatPkr(vol2Pricing.salePricePkr)}
                  </span>
                  <span className="line-through text-white/70">
                    {formatPkr(vol2Pricing.originalPricePkr)}
                  </span>
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
