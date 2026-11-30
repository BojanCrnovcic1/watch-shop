import { useEffect } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../../hooks/useCart";
import { formatPriceKM } from "../../data/watches";
import Button from "../common/Button";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { detailedItems, cartCount, subtotal, updateQuantity, removeFromCart } =
    useCart();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cart-drawer">
      <button
        className="cart-drawer__backdrop"
        type="button"
        aria-label="Zatvori korpu"
        onClick={onClose}
      />

      <aside
        className="cart-drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <header className="cart-drawer__header">
          <div>
            <span className="cart-drawer__eyebrow">YOUR SELECTION</span>

            <h2 className="cart-drawer__title">
              Vaša korpa
              <span> ({cartCount})</span>
            </h2>
          </div>

          <button
            type="button"
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Zatvori"
          >
            ×
          </button>
        </header>

        {detailedItems.length === 0 ? (
          <div className="cart-drawer__empty">
            <span className="cart-drawer__empty-icon">◇</span>

            <h3>Vaša korpa je prazna</h3>

            <p>
              Otkrijte našu kolekciju pažljivo odabranih satova i pronađite
              model koji odgovara vašem stilu.
            </p>

            <Button variant="primary" fullWidth onClick={onClose}>
              NASTAVITE KUPOVINU
            </Button>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {detailedItems.map(({ watch, variant, quantity }) => (
                <article
                  className="cart-drawer-item"
                  key={`${watch.id}-${variant.id}`}
                >
                  <Link
                    to={`/product/${watch.slug}`}
                    className="cart-drawer-item__image"
                    onClick={onClose}
                  >
                    <img
                      src={variant.images[0]}
                      alt={`${watch.brand} ${watch.name}`}
                    />
                  </Link>

                  <div className="cart-drawer-item__content">
                    <span className="cart-drawer-item__brand">
                      {watch.brand}
                    </span>

                    <h3 className="cart-drawer-item__name">{watch.name}</h3>

                    <span className="cart-drawer-item__variant">
                      {variant.colorName}
                    </span>

                    <strong className="cart-drawer-item__price">
                      {formatPriceKM(watch.price)}
                    </strong>

                    <div className="cart-drawer-item__bottom">
                      <div className="cart-drawer-item__quantity">
                        <button
                          type="button"
                          aria-label="Smanji količinu"
                          disabled={quantity <= 1}
                          onClick={() =>
                            updateQuantity(watch.id, variant.id, quantity - 1)
                          }
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          aria-label="Povećaj količinu"
                          disabled={quantity >= variant.stock}
                          onClick={() =>
                            updateQuantity(watch.id, variant.id, quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-drawer-item__remove"
                        onClick={() => removeFromCart(watch.id, variant.id)}
                      >
                        UKLONI
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <footer className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>MEĐUZBIR</span>
                <strong>{formatPriceKM(subtotal)}</strong>
              </div>

              <p className="cart-drawer__note">
                Troškovi dostave obračunavaju se prilikom završetka narudžbe.
              </p>

              <Link
                to="/cart"
                className="cart-drawer__checkout-link"
                onClick={onClose}
              >
                <Button variant="primary" fullWidth>
                  PREGLEDAJTE KORPU
                </Button>
              </Link>

              <button
                type="button"
                className="cart-drawer__continue"
                onClick={onClose}
              >
                NASTAVITE KUPOVINU
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
