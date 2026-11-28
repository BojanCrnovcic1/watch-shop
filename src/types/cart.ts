import type { Watch, WatchVariant } from "./watch";

export interface CartItem {
  watchId: string;
  variantId: string;
  quantity: number;
}

export interface CartItemDetails {
  watch: Watch;
  variant: WatchVariant;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  cartCount: number;
  subtotal: number;

  addToCart: (watchId: string, variantId: string) => void;

  removeFromCart: (watchId: string, variantId: string) => void;

  updateQuantity: (
    watchId: string,
    variantId: string,
    quantity: number,
  ) => void;

  clearCart: () => void;
}
