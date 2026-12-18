import { useState } from 'react';
import { CareAndCraftSection } from './components/CareAndCraftSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { CollectionId } from './types/store';

function ToastNotification() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-md bg-[#18181B] text-white text-xs sm:text-sm font-medium shadow-lg whitespace-nowrap"
    >
      {toastMessage}
    </div>
  );
}

function StorefrontContent() {
  const [activeCollection, setActiveCollection] = useState<CollectionId | 'all'>('all');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
      <Navbar onSelectCollection={setActiveCollection} />

      <main className="flex-1">
        <Hero onSelectCollection={setActiveCollection} />
        <CatalogSection
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
        />
        <CareAndCraftSection />
      </main>

      <Footer onSelectCollection={setActiveCollection} />

      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontContent />
    </StoreProvider>
  );
}
