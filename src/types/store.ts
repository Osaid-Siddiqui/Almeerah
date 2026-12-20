export type CollectionId = 'soilee-3pc' | 'vol2-2pc';

export type StitchingType = 'unstitched' | 'stitched';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  sku: string;
  name: string;
  collection: CollectionId;
  collectionLabel: string;
  pieceCount: '3 Piece' | '2 Piece';
  category: string;
  pricePkr: number;
  discountPercent: number;
  stitchedSurchargePkr: number;
  colorTone: string;
  swatchHex: string;
  image: string;
  description: string;
  packageContents: string[];
  careInstructions: string[];
  fabricSpecs: string[];
  manufacturer: string;
  inStock: boolean;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  stitching: StitchingType;
  size?: GarmentSize;
  quantity: number;
  originalUnitPricePkr: number;
  discountPercent: number;
  unitPricePkr: number;
}

export type PaymentMethod = 'cod' | 'easypaisa' | 'bank-transfer' | 'card';

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  postalCode: string;
  notes: string;
  paymentMethod: PaymentMethod;
  easypaisaTxnId?: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: 'Confirmed — Preparing Shipment' | 'Dispatched' | 'Delivered';
  customer: CheckoutFormData;
  items: {
    sku: string;
    name: string;
    collectionLabel: string;
    pieceCount: '3 Piece' | '2 Piece';
    stitching: StitchingType;
    size?: GarmentSize;
    quantity: number;
    originalUnitPricePkr: number;
    discountPercent: number;
    unitPricePkr: number;
    image: string;
  }[];
  originalSubtotalPkr: number;
  productSavingsPkr: number;
  subtotalPkr: number;
  discountPkr: number;
  promoCode?: string;
  shippingPkr: number;
  totalPkr: number;
}
