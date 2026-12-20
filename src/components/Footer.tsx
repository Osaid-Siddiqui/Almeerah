import { FaWhatsapp } from 'react-icons/fa';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/catalog';
import { CollectionId } from '../types/store';

interface FooterProps {
  onSelectCollection: (collection: CollectionId | 'all') => void;
}

export function Footer({ onSelectCollection }: FooterProps) {
  const { setIsOrderTrackerOpen, setIsCartOpen } = useStore();

  const jumpToCollection = (collection: CollectionId | 'all') => {
    onSelectCollection(collection);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF9F6] border-t border-[#E6E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6E2D8]">
          <div className="md:col-span-5">
            <img
              src={BRAND_INFO.logoPrimary}
              alt="Almeerah"
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-4 text-sm text-[#57534E] max-w-sm leading-relaxed">
              Official Almeerah storefront for the Soilee Three Piece Embroidered and Almeerah
              Premium 2-Piece Vol-02 collections.
            </p>
            <p className="mt-3 text-xs font-medium text-[#18181B]">{BRAND_INFO.manufacturer}</p>
            <p className="mt-1 text-xs text-[#57534E]">{BRAND_INFO.website}</p>
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14453D] hover:underline underline-offset-4"
            >
              <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp Orders: {BRAND_INFO.whatsappDisplay}</span>
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-3">
              Collections
            </p>
            <button
              type="button"
              onClick={() => jumpToCollection('all')}
              className="block text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              All Collections
            </button>
            <button
              type="button"
              onClick={() => jumpToCollection('soilee-3pc')}
              className="block text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Soilee 3-Piece Embroidered
            </button>
            <button
              type="button"
              onClick={() => jumpToCollection('vol2-2pc')}
              className="block text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Almeerah 2-Piece Vol-02
            </button>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-3">
              Customer Care
            </p>
            <a
              href="#care-craft"
              className="block text-[#57534E] hover:text-[#18181B] transition-colors"
            >
              Fabric Care Instructions
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="block text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Shopping Bag
            </button>
            <button
              type="button"
              onClick={() => setIsOrderTrackerOpen(true)}
              className="block text-[#57534E] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              Track Order
            </button>
            <a
              href={BRAND_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#14453D] font-medium hover:underline transition-colors"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <p>© {new Date().getFullYear()} Almeerah · City Collection S.I.T.E. Karachi. All rights reserved.</p>
          <p>Cash on Delivery · Nationwide Shipping across Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
