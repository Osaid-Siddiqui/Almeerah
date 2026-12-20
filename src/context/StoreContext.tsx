import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_INFO, CATALOG_PRODUCTS, getSuitPricing } from '../data/catalog';
import {
  CartItem,
  CheckoutFormData,
  GarmentSize,
  OrderRecord,
  Product,
  StitchingType,
} from '../types/store';

interface StoreContextValue {
  cart: CartItem[];
  orders: OrderRecord[];
  wishlistIds: string[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isOrderTrackerOpen: boolean;
  selectedProduct: Product | null;
  latestOrder: OrderRecord | null;
  toastMessage: string | null;
  itemCount: number;
  originalSubtotalPkr: number;
  productSavingsPkr: number;
  subtotalPkr: number;
  shippingPkr: number;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsOrderTrackerOpen: (open: boolean) => void;
  setSelectedProduct: (product: Product | null) => void;
  setLatestOrder: (order: OrderRecord | null) => void;
  addToCart: (
    product: Product,
    options?: { stitching?: StitchingType; size?: GarmentSize; quantity?: number; openDrawer?: boolean }
  ) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: (form: CheckoutFormData, promoCode?: string) => OrderRecord;
  findOrderById: (orderId: string) => OrderRecord | undefined;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'almeerah_cart_v1';
const ORDERS_STORAGE_KEY = 'almeerah_orders_v1';
const WISHLIST_STORAGE_KEY = 'almeerah_wishlist_v1';

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = safeParseJson<CartItem[]>(localStorage.getItem(CART_STORAGE_KEY), []);
    // Re-hydrate product references from catalog to guarantee fresh prices and discounts
    return saved
      .map((item) => {
        const fresh = CATALOG_PRODUCTS.find((p) => p.id === item.product?.id);
        if (!fresh) return null;
        const pricing = getSuitPricing(fresh);
        const surcharge = item.stitching === 'stitched' ? fresh.stitchedSurchargePkr : 0;
        return {
          ...item,
          product: fresh,
          originalUnitPricePkr: pricing.originalPricePkr + surcharge,
          discountPercent: pricing.discountPercent,
          unitPricePkr: pricing.salePricePkr + surcharge,
        };
      })
      .filter((x): x is CartItem => x !== null);
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const saved = safeParseJson<OrderRecord[]>(localStorage.getItem(ORDERS_STORAGE_KEY), []);
    return saved.map((order) => ({
      ...order,
      originalSubtotalPkr: order.originalSubtotalPkr ?? order.subtotalPkr,
      productSavingsPkr: order.productSavingsPkr ?? 0,
      items: (order.items ?? []).map((item) => ({
        ...item,
        pieceCount:
          item.pieceCount ?? (item.collectionLabel?.includes('2-Piece') ? '2 Piece' : '3 Piece'),
        originalUnitPricePkr: item.originalUnitPricePkr ?? item.unitPricePkr,
        discountPercent: item.discountPercent ?? 0,
      })),
    }));
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeParseJson<string[]>(localStorage.getItem(WISHLIST_STORAGE_KEY), [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (
    product: Product,
    options?: { stitching?: StitchingType; size?: GarmentSize; quantity?: number; openDrawer?: boolean }
  ) => {
    const stitching = options?.stitching ?? 'unstitched';
    const size = stitching === 'stitched' ? options?.size ?? 'M' : undefined;
    const quantity = Math.max(1, options?.quantity ?? 1);
    const pricing = getSuitPricing(product);
    const surcharge = stitching === 'stitched' ? product.stitchedSurchargePkr : 0;
    const originalUnitPricePkr = pricing.originalPricePkr + surcharge;
    const unitPricePkr = pricing.salePricePkr + surcharge;
    const cartItemId = `${product.id}__${stitching}__${size ?? 'unstitched'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          product,
          stitching,
          size,
          quantity,
          originalUnitPricePkr,
          discountPercent: pricing.discountPercent,
          unitPricePkr,
        },
      ];
    });

    setToastMessage(`Added ${product.name} to bag`);
    if (options?.openDrawer !== false) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const originalSubtotalPkr = useMemo(
    () => cart.reduce((sum, item) => sum + item.originalUnitPricePkr * item.quantity, 0),
    [cart]
  );

  const subtotalPkr = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPricePkr * item.quantity, 0),
    [cart]
  );

  const productSavingsPkr = Math.max(0, originalSubtotalPkr - subtotalPkr);

  const shippingPkr = useMemo(() => {
    if (subtotalPkr === 0) return 0;
    return subtotalPkr >= BRAND_INFO.freeShippingThresholdPkr ? 0 : BRAND_INFO.flatShippingPkr;
  }, [subtotalPkr]);

  const placeOrder = (form: CheckoutFormData, promoCode?: string): OrderRecord => {
    const cleanPromo = promoCode?.trim().toUpperCase();
    const discountPkr =
      cleanPromo === 'ALMEERAH10' ? Math.round(subtotalPkr * 0.1) : 0;
    const discountedSubtotal = Math.max(0, subtotalPkr - discountPkr);
    const finalShipping =
      discountedSubtotal >= BRAND_INFO.freeShippingThresholdPkr
        ? 0
        : BRAND_INFO.flatShippingPkr;
    const totalPkr = discountedSubtotal + finalShipping;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const order: OrderRecord = {
      orderId: `ALM-${new Date().getFullYear()}-${randomDigits}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed — Preparing Shipment',
      customer: form,
      items: cart.map((item) => ({
        sku: item.product.sku,
        name: item.product.name,
        collectionLabel: item.product.collectionLabel,
        pieceCount: item.product.pieceCount,
        stitching: item.stitching,
        size: item.size,
        quantity: item.quantity,
        originalUnitPricePkr: item.originalUnitPricePkr,
        discountPercent: item.discountPercent,
        unitPricePkr: item.unitPricePkr,
        image: item.product.image,
      })),
      originalSubtotalPkr,
      productSavingsPkr,
      subtotalPkr,
      discountPkr,
      promoCode: discountPkr > 0 ? cleanPromo : undefined,
      shippingPkr: finalShipping,
      totalPkr,
    };

    setOrders((prev) => [order, ...prev]);
    setLatestOrder(order);
    clearCart();
    return order;
  };

  const findOrderById = (orderId: string) => {
    const normalized = orderId.trim().toUpperCase();
    return orders.find((o) => o.orderId.toUpperCase() === normalized);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        orders,
        wishlistIds,
        isCartOpen,
        isCheckoutOpen,
        isOrderTrackerOpen,
        selectedProduct,
        latestOrder,
        toastMessage,
        itemCount,
        originalSubtotalPkr,
        productSavingsPkr,
        subtotalPkr,
        shippingPkr,
        setIsCartOpen,
        setIsCheckoutOpen,
        setIsOrderTrackerOpen,
        setSelectedProduct,
        setLatestOrder,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        placeOrder,
        findOrderById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
