import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Logo from "../common/Logo";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import { navigationLinks, shopCategories } from "../../data/navigationLinks";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import CartDrawer from "../cart/CartDrawer";

type HeaderIconProps = {
  type: "search" | "wishlist" | "cart" | "menu";
};

const HeaderIcon = ({ type }: HeaderIconProps) => {
  const commonProps = {
    width: 21,
    height: 21,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="10.8" cy="10.8" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      );

    case "wishlist":
      return (
        <svg {...commonProps}>
          <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />
        </svg>
      );

    case "cart":
      return (
        <svg {...commonProps}>
          <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 8H6" />
          <circle cx="10" cy="21" r="1" />
          <circle cx="18" cy="21" r="1" />
        </svg>
      );

    case "menu":
      return (
        <svg {...commonProps}>
          <path d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      );
  }
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    setShopOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="header__container">
          {/* Desktop navigation */}
          <nav className="header__navigation" aria-label="Main navigation">
            <div
              className={`header__shop ${shopOpen ? "header__shop--open" : ""}`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                className="header__link header__shop-trigger"
                type="button"
                aria-expanded={shopOpen}
                onClick={() => setShopOpen((prev) => !prev)}
              >
                SHOP
                <span className="header__chevron" />
              </button>

              <div className="header__dropdown">
                <div className="header__dropdown-inner">
                  <span className="header__dropdown-label">
                    EXPLORE COLLECTION
                  </span>

                  {shopCategories.map((category) => (
                    <Link
                      key={category.href}
                      to={category.href}
                      className="header__dropdown-link"
                      onClick={() => setShopOpen(false)}
                    >
                      {category.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navigationLinks.slice(1).map((link) => (
              <Link key={link.href} to={link.href} className="header__link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu trigger */}
          <button
            className="header__mobile-trigger"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <HeaderIcon type="menu" />
          </button>

          {/* Center logo */}
          <div className="header__logo">
            <Logo />
          </div>

          {/* Header actions */}
          <div className="header__actions">
            <button
              className="header__action"
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <HeaderIcon type="search" />
            </button>

            <Link
              to="/wishlist"
              className="header__action header__action--count"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <HeaderIcon type="wishlist" />

              {wishlistCount > 0 && (
                <span className="header__count">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="header__action header__action--count"
              aria-label={`Shopping cart, ${cartCount} items`}
              aria-expanded={cartOpen}
              onClick={() => setCartOpen(true)}
            >
              <HeaderIcon type="cart" />

              {cartCount > 0 && (
                <span className="header__count">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSearch={() => {
          setMobileOpen(false);
          setSearchOpen(true);
        }}
      />

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Header;
