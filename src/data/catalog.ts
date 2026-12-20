import { OrderRecord, Product } from '../types/store';

export const SOILEE_DISCOUNT_PERCENT = 10;
export const VOL2_DISCOUNT_PERCENT = 11;

export const BRAND_INFO = {
  name: 'Almeerah',
  website: 'WWW.ALMEERAH.COM',
  manufacturer: 'City Collection · S.I.T.E. Karachi',
  packagingNote: 'Queen Seal Resealable Cover',
  logoPrimary: '/assets/catalog/brand/almeerah_logo.png',
  logoOrnate: '/assets/catalog/brand/almeerah_ornate_logo.png',
  monogram: '/assets/catalog/brand/almeerah_monogram.png',
  whatsappDisplay: '0311 2534957',
  whatsappInternational: '923112534957',
  whatsappLink: 'https://wa.me/923112534957',
  easypaisaNumber: '0311 2534957',
  freeShippingThresholdPkr: 5000,
  flatShippingPkr: 250,
  stitchedSurchargePkr: 1800,
};

export const SOILEE_PACKAGE_CONTENTS = [
  'Printed Luxury Emb Shirt [Boring]',
  'Printed Luxury Border Dupatta [Boring]',
  'Dyed Trouser [Premium]',
];

export const VOL2_PACKAGE_CONTENTS = [
  'Almeerah Premium Printed Lawn Shirt',
  'Coordinated Printed Border Trouser / All-Over Fabric',
  'Queen Seal Resealable Cover Packaging',
];

export const OFFICIAL_CARE_INSTRUCTIONS = [
  'Home Laundering Recommended',
  'Do Not Expose Damp Fabric To Strong Sunlight',
  'Iron At Moderate Temperature',
  'Dry Clean Recommended',
  'Do Not Use Any Type Of Bleach or Stain Removing Chemicals',
];

export const CATALOG_PRODUCTS: Product[] = [
  // === SOILEE THREE PIECE EMBROIDERED COLLECTION (PKR 4,495) ===
  {
    id: 'soilee-01',
    sku: 'SOL-3P-01',
    name: 'Buttercream Botanical Schiffli',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Buttercream & Olive',
    swatchHex: '#DFCF99',
    image: '/assets/catalog/soilee/soilee_01.jpg',
    description:
      'Sunlit buttercream printed lawn shirt accented with intricate ivory schiffli boring embroidery along the hem, delicate black neckline trim, scalloped boring border dupatta, and matching premium dyed trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-02',
    sku: 'SOL-3P-02',
    name: 'Powder Aqua Floral Schiffli',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Powder Aqua & Ivory',
    swatchHex: '#92D5E0',
    image: '/assets/catalog/soilee/soilee_02.jpg',
    description:
      'Breezy powder-aqua tonal floral print enhanced with scalloped schiffli boring embroidery at the daman and dupatta pallu, paired with a premium dyed aqua trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-03',
    sku: 'SOL-3P-03',
    name: 'Emerald Forest & Antique Gold',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Emerald Green & Gold',
    swatchHex: '#254C3E',
    image: '/assets/catalog/soilee/soilee_03.jpg',
    description:
      'Deep emerald forest botanical print framed with antique gold paisley motifs, ornate scalloped boring embroidery across the shirt border and dupatta, and a dyed emerald trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-04',
    sku: 'SOL-3P-04',
    name: 'Ivory Sand & Peacock Teal',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Ivory & Peacock Teal',
    swatchHex: '#1D7E96',
    image: '/assets/catalog/soilee/soilee_04.jpg',
    description:
      'Warm ivory sand canvas blooming with vibrant peacock-teal florals, accented with scalloped boring work on the hem and printed border dupatta, plus a dyed sand trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-05',
    sku: 'SOL-3P-05',
    name: 'Desert Mocha & Espresso Bloom',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Mocha & Espresso',
    swatchHex: '#9C7B5C',
    image: '/assets/catalog/soilee/soilee_05.jpg',
    description:
      'Earthy desert mocha botanical print styled with rich espresso geometric border detailing, fine scalloped schiffli boring dupatta, and a premium dyed biscuit trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-06',
    sku: 'SOL-3P-06',
    name: 'Sage Ivory & Terracotta Spice',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Ivory, Sage & Terracotta',
    swatchHex: '#C86D51',
    image: '/assets/catalog/soilee/soilee_06.jpg',
    description:
      'Delicate ivory wildflower print balanced by sage green and terracotta woven border bands, intricate scalloped boring dupatta border, and a dyed ivory trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-07',
    sku: 'SOL-3P-07',
    name: 'Misty Eucalyptus & Stone',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Eucalyptus Sage',
    swatchHex: '#8EA39B',
    image: '/assets/catalog/soilee/soilee_07.jpg',
    description:
      'Muted eucalyptus-sage floral lawn finished with tonal schiffli eyelet embroidery along the shirt daman and scalloped luxury border dupatta, paired with a dyed sage trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-08',
    sku: 'SOL-3P-08',
    name: 'Blush Peach & Marigold Border',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Peach & Marigold',
    swatchHex: '#DDA172',
    image: '/assets/catalog/soilee/soilee_08.jpg',
    description:
      'Warm blush-peach floral shirt complemented by burnished marigold sleeve borders, delicate scalloped boring embroidery on the dupatta, and a dyed fawn trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-09',
    sku: 'SOL-3P-09',
    name: 'Slate Ash & Midnight Indigo',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Slate Grey & Indigo',
    swatchHex: '#354A63',
    image: '/assets/catalog/soilee/soilee_09.jpg',
    description:
      'Cool slate-grey botanical print contrasted with a midnight indigo leaf-printed luxury boring border dupatta and matching dyed slate trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },
  {
    id: 'soilee-10',
    sku: 'SOL-3P-10',
    name: 'Charcoal Olive & Marigold Blossom',
    collection: 'soilee-3pc',
    collectionLabel: 'Soilee · Three Piece Embroidered',
    pieceCount: '3 Piece',
    category: 'Three Piece Embroidered',
    pricePkr: 4495,
    discountPercent: SOILEE_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Charcoal Olive & Orange',
    swatchHex: '#5B6258',
    image: '/assets/catalog/soilee/soilee_10.jpg',
    description:
      'Deep charcoal-olive ground illuminated with vivid marigold blossoms, tonal schiffli boring hem work, contrast printed border dupatta, and dyed olive-grey trouser.',
    packageContents: SOILEE_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 3-Piece Lawn Suite',
      'Schiffli Boring Embroidered Daman & Dupatta Border',
      'Official Retail: PKR 4,495/-',
    ],
    manufacturer: 'Almeerah · www.almeerah.com',
    inStock: true,
  },

  // === ALMEERAH PREMIUM 2-PIECE PRINTED VOL-02 (PKR 2,495) ===
  {
    id: 'vol2-01',
    sku: 'ALM-2P-01',
    name: 'Teal Lotus & Damask Border',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Pine Teal & Terracotta',
    swatchHex: '#2F5C55',
    image: '/assets/catalog/vol2/vol2_01.jpg',
    description:
      'Almeerah Premium 2-Piece printed lawn featuring pine-teal pinstripes with heritage lotus motifs and an intricate terracotta-and-mint damask border, packaged in a Queen Seal resealable cover.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-02',
    sku: 'ALM-2P-02',
    name: 'Ivory Check & Crimson Chevron',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Ivory, Navy & Crimson',
    swatchHex: '#8E2936',
    image: '/assets/catalog/vol2/vol2_02.jpg',
    description:
      'Crisp ivory woven-grid lawn scattered with delicate crimson and saffron buds, anchored by a bold navy chevron, maroon floral vine, and mustard geometric border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-03',
    sku: 'ALM-2P-03',
    name: 'Pistachio Meadow & Raspberry Stripe',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Pistachio & Raspberry',
    swatchHex: '#D14576',
    image: '/assets/catalog/vol2/vol2_03.jpg',
    description:
      'Fresh pistachio pinstripe lawn adorned with painterly blush-pink and periwinkle garden florals, finished with a striking raspberry lace-motif and diagonal stripe border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-04',
    sku: 'ALM-2P-04',
    name: 'Saffron Tapestry & Mahogany Border',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Saffron & Mahogany',
    swatchHex: '#6B3629',
    image: '/assets/catalog/vol2/vol2_04.jpg',
    description:
      'Warm saffron and antique sand tapestry-inspired print paired with a structured mahogany brown scalloped and striped border on breathable premium lawn.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-05',
    sku: 'ALM-2P-05',
    name: 'Celadon Foliage & Onyx Diamond',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Celadon & Onyx',
    swatchHex: '#1F2421',
    image: '/assets/catalog/vol2/vol2_05.jpg',
    description:
      'Pale celadon pinstripe canvas contrasted with bold ink-black botanical silhouettes and a graphic geometric diamond border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-06',
    sku: 'ALM-2P-06',
    name: 'Midnight Teal & Lime Paisley',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Midnight Teal, Lime & Berry',
    swatchHex: '#16465C',
    image: '/assets/catalog/vol2/vol2_06.jpg',
    description:
      'Deep midnight-teal striped lawn energized by vibrant chartreuse paisley motifs and a crisp berry-pink tribal diamond border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-07',
    sku: 'ALM-2P-07',
    name: 'Royal Sapphire & Crimson Heritage',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Royal Sapphire & Crimson',
    swatchHex: '#1D3F8C',
    image: '/assets/catalog/vol2/vol2_07.jpg',
    description:
      'Regal sapphire-blue printed lawn dotted with jewel-toned Mughal bouquets and framed by an ornate crimson, emerald, and gold medallion border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-08',
    sku: 'ALM-2P-08',
    name: 'Seafoam Mint & Greek Key',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Seafoam Mint & Onyx',
    swatchHex: '#6EC8B5',
    image: '/assets/catalog/vol2/vol2_08.jpg',
    description:
      'Refreshing seafoam-mint pinstripe lawn featuring black floral paisleys and an architectural Greek-key border in burgundy, mustard, and charcoal.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-09',
    sku: 'ALM-2P-09',
    name: 'Ivory Bamboo & Burnt Terracotta',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Ivory & Terracotta',
    swatchHex: '#C7582A',
    image: '/assets/catalog/vol2/vol2_09.jpg',
    description:
      'Modernist ivory-and-charcoal bamboo stripe lawn finished with a warm burnt-terracotta and citrus woven-check border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
  {
    id: 'vol2-10',
    sku: 'ALM-2P-10',
    name: 'Chalk White & Ebony Dahlia',
    collection: 'vol2-2pc',
    collectionLabel: 'Almeerah Premium · 2-Piece Vol-02',
    pieceCount: '2 Piece',
    category: '2-Piece Printed Collection',
    pricePkr: 2495,
    discountPercent: VOL2_DISCOUNT_PERCENT,
    stitchedSurchargePkr: 1800,
    colorTone: 'Chalk White & Ebony',
    swatchHex: '#202022',
    image: '/assets/catalog/vol2/vol2_10.jpg',
    description:
      'Timeless monochrome chalk-white pinstripe lawn printed with dramatic ebony dahlia blooms and a crisp graphic zig-zag chevron border.',
    packageContents: VOL2_PACKAGE_CONTENTS,
    careInstructions: OFFICIAL_CARE_INSTRUCTIONS,
    fabricSpecs: [
      'Unstitched 2-Piece Printed Collection (Vol-02)',
      'Manufactured by City Collection S.I.T.E. Karachi',
      'Queen Seal Resealable Cover Packaging',
    ],
    manufacturer: 'City Collection · S.I.T.E. Karachi',
    inStock: true,
  },
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function getDiscountedPrice(originalPricePkr: number, discountPercent: number): number {
  const discountAmount = Math.round(originalPricePkr * (discountPercent / 100));
  return Math.max(0, originalPricePkr - discountAmount);
}

export function getSuitPricing(product: Product) {
  const discountAmountPkr = Math.round(product.pricePkr * (product.discountPercent / 100));
  const salePricePkr = Math.max(0, product.pricePkr - discountAmountPkr);
  return {
    originalPricePkr: product.pricePkr,
    discountPercent: product.discountPercent,
    discountAmountPkr,
    salePricePkr,
  };
}

export function getDirectWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BRAND_INFO.whatsappInternational}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function formatPaymentLabel(method: OrderRecord['customer']['paymentMethod']): string {
  if (method === 'cod') return 'Cash on Delivery (COD)';
  if (method === 'easypaisa') return 'Easypaisa';
  if (method === 'bank-transfer') return 'Bank Transfer (IBFT / Raast)';
  return 'Debit / Credit Card';
}

export function buildOrderWhatsAppMessage(order: OrderRecord): string {
  const lines: string[] = [
    `*NEW ORDER — ${BRAND_INFO.name.toUpperCase()}*`,
    `Order ID: #${order.orderId}`,
    `Date: ${new Date(order.createdAt).toLocaleString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })}`,
    '',
    '*CUSTOMER DETAILS*',
    `Name: ${order.customer.fullName}`,
    `Phone: ${order.customer.phone}`,
    `Email: ${order.customer.email}`,
    `City: ${order.customer.city}`,
    `Address: ${order.customer.address}`,
    `Postal Code: ${order.customer.postalCode}`,
    ...(order.customer.notes.trim() ? [`Instructions: ${order.customer.notes.trim()}`] : []),
    `Payment Method: ${formatPaymentLabel(order.customer.paymentMethod)}`,
    ...(order.customer.paymentMethod === 'easypaisa' && order.customer.easypaisaTxnId?.trim()
      ? [`Easypaisa TID: ${order.customer.easypaisaTxnId.trim()}`]
      : []),
    '',
    '*ORDER ITEMS*',
  ];

  order.items.forEach((item, index) => {
    const formatText =
      item.stitching === 'stitched'
        ? `Custom Stitched (Size ${item.size ?? 'M'})`
        : 'Unstitched';
    const lineBefore = item.originalUnitPricePkr * item.quantity;
    const lineAfter = item.unitPricePkr * item.quantity;
    lines.push(
      `${index + 1}. ${item.name} (${item.sku})`,
      `   Collection: ${item.pieceCount} · ${formatText}`,
      `   Qty: ${item.quantity}`,
      `   Before Discount: ${formatPkr(item.originalUnitPricePkr)} each (${formatPkr(lineBefore)})`,
      `   Discount: ${item.discountPercent}% off suit`,
      `   After Discount: ${formatPkr(item.unitPricePkr)} each (${formatPkr(lineAfter)})`
    );
  });

  lines.push(
    '',
    '*PRICE SUMMARY*',
    `Subtotal Before Discount: ${formatPkr(order.originalSubtotalPkr)}`,
    `Product Discounts Saved: - ${formatPkr(order.productSavingsPkr)}`,
    `Subtotal After Discount: ${formatPkr(order.subtotalPkr)}`,
    ...(order.discountPkr > 0
      ? [`Promo Code (${order.promoCode}): - ${formatPkr(order.discountPkr)}`]
      : []),
    `Delivery: ${order.shippingPkr === 0 ? 'Free' : formatPkr(order.shippingPkr)}`,
    `*Total Payable: ${formatPkr(order.totalPkr)}*`,
    '',
    'Please confirm my order. Thank you!'
  );

  return lines.join('\n');
}
