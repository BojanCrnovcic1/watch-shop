import { useContext } from "react";
import {
  CartContext,
  type ExtendedCartContextType,
} from "../context/CartContext";

export const useCart = (): ExtendedCartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart mora biti korišten unutar CartProvider-a");
  }
  return context;
};
