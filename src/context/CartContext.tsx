import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import type { CartItem, CartItemDetails, CartContextType } from "../types/cart";

import { MOCK_WATCHES } from "../data/watches";

export interface ExtendedCartContextType extends CartContextType {
  detailedItems: CartItemDetails[];
}

const CART_STORAGE_KEY = "orven_cart_v1";

const validateCartItems = (data: unknown): CartItem[] => {
  if (!Array.isArray(data)) return [];

  const validated: CartItem[] = [];

  data.forEach((item: unknown) => {
    if (!item || typeof item !== "object") return;

    const candidate = item as Partial<CartItem>;

    if (
      typeof candidate.watchId !== "string" ||
      typeof candidate.variantId !== "string" ||
      typeof candidate.quantity !== "number" ||
      !Number.isInteger(candidate.quantity) ||
      candidate.quantity <= 0
    ) {
      return;
    }

    const watch = MOCK_WATCHES.find((entry) => entry.id === candidate.watchId);

    const variant = watch?.variants.find(
      (entry) => entry.id === candidate.variantId,
    );

    if (!watch || !variant || variant.stock <= 0) return;

    const quantity = Math.min(candidate.quantity, variant.stock);

    const existing = validated.find(
      (entry) =>
        entry.watchId === candidate.watchId &&
        entry.variantId === candidate.variantId,
    );

    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, variant.stock);
      return;
    }

    validated.push({
      watchId: candidate.watchId,
      variantId: candidate.variantId,
      quantity,
    });
  });

  return validated;
};

const loadCart = (): CartItem[] => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);

    if (!saved) return [];

    return validateCartItems(JSON.parse(saved));
  } catch (error) {
    console.error("Greška pri učitavanju korpe:", error);
    return [];
  }
};

export const CartContext = createContext<ExtendedCartContextType | undefined>(
  undefined,
);

export const CartProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Greška pri čuvanju korpe:", error);
    }
  }, [items]);

  const addToCart = useCallback((watchId: string, variantId: string) => {
    const watch = MOCK_WATCHES.find((entry) => entry.id === watchId);

    const variant = watch?.variants.find((entry) => entry.id === variantId);

    if (!watch || !variant || variant.stock <= 0) return;

    setItems((previous) => {
      const existing = previous.find(
        (item) => item.watchId === watchId && item.variantId === variantId,
      );

      if (existing) {
        if (existing.quantity >= variant.stock) {
          return previous;
        }

        return previous.map((item) =>
          item.watchId === watchId && item.variantId === variantId
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, variant.stock),
              }
            : item,
        );
      }

      return [
        ...previous,
        {
          watchId,
          variantId,
          quantity: 1,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((watchId: string, variantId: string) => {
    setItems((previous) =>
      previous.filter(
        (item) => !(item.watchId === watchId && item.variantId === variantId),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (watchId: string, variantId: string, quantity: number) => {
      if (!Number.isFinite(quantity)) return;

      if (quantity <= 0) {
        removeFromCart(watchId, variantId);
        return;
      }

      const watch = MOCK_WATCHES.find((entry) => entry.id === watchId);

      const variant = watch?.variants.find((entry) => entry.id === variantId);

      if (!variant || variant.stock <= 0) return;

      const safeQuantity = Math.min(Math.floor(quantity), variant.stock);

      setItems((previous) =>
        previous.map((item) =>
          item.watchId === watchId && item.variantId === variantId
            ? {
                ...item,
                quantity: safeQuantity,
              }
            : item,
        ),
      );
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const detailedItems = useMemo<CartItemDetails[]>(() => {
    return items.flatMap((item) => {
      const watch = MOCK_WATCHES.find((entry) => entry.id === item.watchId);

      const variant = watch?.variants.find(
        (entry) => entry.id === item.variantId,
      );

      if (!watch || !variant) return [];

      return [
        {
          watch,
          variant,
          quantity: item.quantity,
        },
      ];
    });
  }, [items]);

  const cartCount = useMemo(
    () => detailedItems.reduce((total, item) => total + item.quantity, 0),
    [detailedItems],
  );

  const subtotal = useMemo(
    () =>
      detailedItems.reduce(
        (total, item) => total + item.watch.price * item.quantity,
        0,
      ),
    [detailedItems],
  );

  const value = useMemo<ExtendedCartContextType>(
    () => ({
      items,
      detailedItems,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      detailedItems,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
