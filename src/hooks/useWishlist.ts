import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import type { WishlistContextType } from "../types/shop";

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist mora biti korišten unutar WishlistProvider-a");
  }
  return context;
};
