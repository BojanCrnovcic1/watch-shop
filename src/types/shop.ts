import type { WatchCategoryId } from "./watch";

// CATEGORIES

export type CatalogCategoryId = "sve" | WatchCategoryId;

export interface WatchCategory {
  id: CatalogCategoryId;
  label: string;
}

// FILTERS

export type WatchSortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "name-asc";

export interface CatalogFilters {
  category: CatalogCategoryId;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: WatchSortOption;
  onlyAvailable: boolean;
  onlyNew: boolean;
  onlyLimited: boolean;
}

// WISHLIST

export interface WishlistItem {
  watchId: string;
}

export interface WishlistContextType {
  items: WishlistItem[];
  wishlistCount: number;

  addToWishlist: (watchId: string) => void;
  removeFromWishlist: (watchId: string) => void;
  toggleWishlist: (watchId: string) => void;
  isInWishlist: (watchId: string) => boolean;
}

// SHOP UI

export type ShopDrawerType = "cart" | "wishlist" | null;

export interface ShopUIContextType {
  activeDrawer: ShopDrawerType;
  openDrawer: (drawer: ShopDrawerType) => void;
  closeDrawer: () => void;

  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
}

// INTRO

export interface IntroData {
  brandName: string;
  established: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  backgroundImage: string;
}

export type IntroAnimationState = "idle" | "entering" | "exiting" | "completed";

// NAVIGATION

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  category?: CatalogCategoryId;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}
