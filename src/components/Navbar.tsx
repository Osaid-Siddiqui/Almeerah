import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/catalog';
import { CollectionId } from '../types/store';

interface NavbarProps {
  onSelectCollection: (collection: CollectionId | 'all') => void;
}

export function Navbar({ onSelectCollection }: NavbarProps) {
  const { itemCount, setIsCartOpen, setIsOrderTrackerOpen } = useStore();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavCollection = (collection: CollectionId) => {
    onSelectCollection(collection);
    setMobileMenuOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="sticky top-0 z-40 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6E2D8]">
        {showAnnouncement && (
          <div className="bg-[#14453D] text-white h-8 px-2 md:px-4 flex items-center justify-between text-[11px] sm:text-xs overflow-hidden">
            <span className="hidden md:block w-6 shrink-0" aria-hidden="true" />
            {/* Mobile-only infinite scrolling announcement text */}
            <div className="md:hidden flex-1 overflow-hidden mr-2">
              <div className="animate-marquee items-center whitespace-nowrap tracking-wide">
                <span className="pr-10">
                  10% Off 3-Piece · 11% Off 2-Piece · Free Delivery above PKR 5,000
                </span>
                <span className="pr-10" aria-hidden="true">
                  10% Off 3-Piece · 11% Off 2-Piece · Free Delivery above PKR 5,000
                </span>
              </div>
            </div>
            {/* Desktop static centered text */}
            <p className="hidden md:block truncate text-center tracking-wide">
              10% Off 3-Piece · 11% Off 2-Piece · Free Delivery above PKR 5,000
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss delivery notice"
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={() => onSelectCollection('all')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D] rounded-sm"
          >
            <img
              src={BRAND_INFO.monogram}
              alt="Almeerah monogram"
              className="h-6 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-tight text-[#18181B]">
              Almeerah
            </span>
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <button
              type="button"
              onClick={() => handleNavCollection('soilee-3pc')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Soilee 3-Piece
            </button>
            <button
              type="button"
              onClick={() => handleNavCollection('vol2-2pc')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              2-Piece Vol-02
            </button>
            <a
              href="#care-craft"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Care &amp; Craft
            </a>
            <button
              type="button"
              onClick={() => setIsOrderTrackerOpen(true)}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track Order
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-md bg-[#14453D] text-white text-xs sm:text-sm font-medium hover:bg-[#0E332D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14453D]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              <span className="tabular-nums">({itemCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#18181B] hover:bg-[#F3F1EC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label="Mobile Navigation"
            className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-[#FAF9F6] border-l border-[#E6E2D8] p-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6E2D8]">
                <span className="font-editorial text-2xl font-semibold text-[#18181B]">
                  Almeerah
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-[#F3F1EC] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCollection('all');
                    setMobileMenuOpen(false);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-left px-3 py-3 text-base font-medium text-[#18181B] rounded-md hover:bg-[#F3F1EC] cursor-pointer"
                >
                  All Collections
                </button>
                <button
                  type="button"
                  onClick={() => handleNavCollection('soilee-3pc')}
                  className="w-full text-left px-3 py-3 text-base font-medium text-[#18181B] rounded-md hover:bg-[#F3F1EC] cursor-pointer"
                >
                  Soilee 3-Piece Embroidered
                </button>
                <button
                  type="button"
                  onClick={() => handleNavCollection('vol2-2pc')}
                  className="w-full text-left px-3 py-3 text-base font-medium text-[#18181B] rounded-md hover:bg-[#F3F1EC] cursor-pointer"
                >
                  Almeerah 2-Piece Vol-02
                </button>
                <a
                  href="#care-craft"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left px-3 py-3 text-base font-medium text-[#18181B] rounded-md hover:bg-[#F3F1EC]"
                >
                  Care &amp; Package Details
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsOrderTrackerOpen(true);
                  }}
                  className="w-full text-left px-3 py-3 text-base font-medium text-[#18181B] rounded-md hover:bg-[#F3F1EC] cursor-pointer"
                >
                  Track Your Order
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E6E2D8] text-xs text-[#57534E] space-y-1.5">
              <p className="font-medium text-[#18181B]">{BRAND_INFO.manufacturer}</p>
              <a
                href={BRAND_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#14453D] font-medium hover:underline"
              >
                <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
              </a>
              <p>{BRAND_INFO.website}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
