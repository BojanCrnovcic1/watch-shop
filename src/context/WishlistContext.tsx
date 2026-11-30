import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import type { WishlistItem, WishlistContextType } from "../types/shop";

import { MOCK_WATCHES } from "../data/watches";

const WISHLIST_STORAGE_KEY = "orven_wishlist_v1";

const validateWishlistItems = (data: unknown): WishlistItem[] => {
  if (!Array.isArray(data)) return [];

  const validIds = new Set(MOCK_WATCHES.map((watch) => watch.id));
  const uniqueIds = new Set<string>();

  return data.flatMap((item: unknown) => {
    if (!item || typeof item !== "object") return [];

    const candidate = item as Partial<WishlistItem>;

    if (
      typeof candidate.watchId !== "string" ||
      !validIds.has(candidate.watchId) ||
      uniqueIds.has(candidate.watchId)
    ) {
      return [];
    }

    uniqueIds.add(candidate.watchId);

    return [{ watchId: candidate.watchId }];
  });
};

const loadWishlist = (): WishlistItem[] => {
  try {
    const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);

    if (!saved) return [];

    return validateWishlistItems(JSON.parse(saved));
  } catch (error) {
    console.error("Greška pri učitavanju liste želja:", error);
    return [];
  }
};

export const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

export const WishlistProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [items, setItems] = useState<WishlistItem[]>(loadWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Greška pri čuvanju liste želja:", error);
    }
  }, [items]);

  const isInWishlist = useCallback(
    (watchId: string): boolean =>
      items.some((item) => item.watchId === watchId),
    [items],
  );

  const addToWishlist = useCallback((watchId: string) => {
    const exists = MOCK_WATCHES.some((watch) => watch.id === watchId);

    if (!exists) return;

    setItems((previous) => {
      if (previous.some((item) => item.watchId === watchId)) {
        return previous;
      }

      return [...previous, { watchId }];
    });
  }, []);

  const removeFromWishlist = useCallback((watchId: string) => {
    setItems((previous) => previous.filter((item) => item.watchId !== watchId));
  }, []);

  const toggleWishlist = useCallback((watchId: string) => {
    const exists = MOCK_WATCHES.some((watch) => watch.id === watchId);

    if (!exists) return;

    setItems((previous) => {
      const alreadyExists = previous.some((item) => item.watchId === watchId);

      if (alreadyExists) {
        return previous.filter((item) => item.watchId !== watchId);
      }

      return [...previous, { watchId }];
    });
  }, []);

  const wishlistCount = items.length;

  const value = useMemo<WishlistContextType>(
    () => ({
      items,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
    }),
    [
      items,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
