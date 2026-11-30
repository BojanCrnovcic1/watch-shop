import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import SmoothScroll from "./components/common/SmoohScroll";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <WishlistProvider>
      <CartProvider>
        <SmoothScroll>
          <RouterProvider router={router} />
        </SmoothScroll>
      </CartProvider>
    </WishlistProvider>
  );
};

export default App;
