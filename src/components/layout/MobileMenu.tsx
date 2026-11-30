import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Logo from "../common/Logo";
import { navigationLinks, shopCategories } from "../../data/navigationLinks";
import { useWishlist } from "../../hooks/useWishlist";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: () => void;
}

const MobileMenu = ({ isOpen, onClose, onSearch }: MobileMenuProps) => {
  const [shopExpanded, setShopExpanded] = useState(false);
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    if (!isOpen) {
      setShopExpanded(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="mobile-menu__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.aside
            className="mobile-menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu__header">
              <Logo />

              <button
                className="mobile-menu__close"
                type="button"
                aria-label="Close menu"
                onClick={onClose}
              >
                <span />
                <span />
              </button>
            </div>

            <div className="mobile-menu__content">
              <div className="mobile-menu__section">
                <button
                  type="button"
                  className={`mobile-menu__link mobile-menu__shop-trigger ${
                    shopExpanded ? "is-expanded" : ""
                  }`}
                  onClick={() => setShopExpanded((prev) => !prev)}
                  aria-expanded={shopExpanded}
                >
                  <span>SHOP</span>
                  <span className="mobile-menu__chevron" />
                </button>

                <AnimatePresence initial={false}>
                  {shopExpanded && (
                    <motion.div
                      className="mobile-menu__categories"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {shopCategories.map((category) => (
                        <Link
                          key={category.href}
                          to={category.href}
                          className="mobile-menu__category"
                          onClick={onClose}
                        >
                          {category.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navigationLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="mobile-menu__link"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                to="/wishlist"
                className="mobile-menu__link"
                onClick={onClose}
              >
                <span>WISHLIST</span>

                {wishlistCount > 0 && (
                  <span className="mobile-menu__item-count">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                className="mobile-menu__link"
                onClick={onSearch}
              >
                SEARCH
              </button>
            </div>

            <div className="mobile-menu__footer">
              <span>THE ART OF TIMELESS DESIGN</span>
              <span>© 2026 ORVÉN</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
