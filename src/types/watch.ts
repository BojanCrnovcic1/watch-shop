export type WatchCategoryId =
  | "muški"
  | "ženski"
  | "limitirane-serije"
  | "ronilački"
  | "hronografi";

export interface WatchVariant {
  id: string;
  colorName: string;
  hexCode: string;
  sku: string;
  stock: number;
  images: string[];
}

export interface WatchSpecs {
  waterResistance: string;
  caseMaterial: string;
  caseDiameter: string;
  caseThickness: string;
  glass: string;
  movement: string;
  caliber: string;
  powerReserve: string;
  strapMaterial: string;
}

export interface WatchReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Watch {
  id: string;
  slug: string;

  // Stvarni proizvođač sata
  brand: string;
  name: string;
  tagline: string;

  price: number;
  oldPrice?: number;

  category: WatchCategoryId;

  isNew?: boolean;
  isLimited?: boolean;
  limitedEditionCount?: number;

  description: string;

  variants: WatchVariant[];
  specs: WatchSpecs;
  reviews: WatchReview[];

  relatedWatchIds: string[];
}
