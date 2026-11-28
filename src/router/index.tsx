import { createBrowserRouter } from "react-router-dom";

import IntroPage from "../pages/IntroPage";
import HomePage from "../pages/HomePage";
import ProductPage from "../pages/ProductPage";
import WishlistPage from "../pages/WishlistPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import FAQPage from "../pages/FAQPage";
import CartPage from "../pages/CartPage";
import NotFoundPage from "../pages/NotFoundPage";

import ShopLayout from "../layouts/ShopLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <IntroPage />,
  },
  {
    element: <ShopLayout />,
    children: [
      {
        path: "/shop",
        element: <HomePage />,
      },
      {
        path: "/product/:slug",
        element: <ProductPage />,
      },
      {
        path: "/wishlist",
        element: <WishlistPage />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/faq",
        element: <FAQPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
