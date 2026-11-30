import { Link } from "react-router-dom";

import { useCart } from "../hooks/useCart";
import { formatPriceKM } from "../data/watches";
import Button from "../components/common/Button";

const CartPage = () => {
  const {
    detailedItems,
    cartCount,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-page__container">
        <header className="cart-page__header">
          <span className="cart-page__eyebrow">ORVÉN / YOUR SELECTION</span>

          <h1>Shopping Bag</h1>

          <p>Pregledajte pažljivo odabrane modele prije nastavka kupovine.</p>
        </header>

        {detailedItems.length === 0 ? (
          <section className="cart-page__empty">
            <span className="cart-page__empty-symbol">◇</span>

            <h2>Vaša korpa je prazna</h2>

            <p>
              Trenutno nemate proizvoda u korpi. Istražite našu kolekciju i
              pronađite svoj idealan sat.
            </p>

            <Link to="/shop">
              <Button variant="primary">ISTRAŽITE KOLEKCIJU</Button>
            </Link>
          </section>
        ) : (
          <div className="cart-page__layout">
            <section className="cart-page__products">
              <div className="cart-page__products-heading">
                <h2>Vaši proizvodi</h2>

                <span>{cartCount} STAVKI</span>
              </div>

              {detailedItems.map(({ watch, variant, quantity }) => (
                <article
                  className="cart-page-item"
                  key={`${watch.id}-${variant.id}`}
                >
                  <Link
                    to={`/product/${watch.slug}`}
                    className="cart-page-item__image"
                  >
                    <img
                      src={variant.images[0]}
                      alt={`${watch.brand} ${watch.name}`}
                    />
                  </Link>

                  <div className="cart-page-item__details">
                    <span className="cart-page-item__brand">{watch.brand}</span>

                    <h3>{watch.name}</h3>

                    <span className="cart-page-item__variant">
                      Boja: {variant.colorName}
                    </span>

                    <span className="cart-page-item__sku">
                      SKU: {variant.sku}
                    </span>

                    <div className="cart-page-item__quantity">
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
                      className="cart-page-item__remove"
                      onClick={() => removeFromCart(watch.id, variant.id)}
                    >
                      UKLONI PROIZVOD
                    </button>
                  </div>

                  <strong className="cart-page-item__price">
                    {formatPriceKM(watch.price * quantity)}
                  </strong>
                </article>
              ))}

              <div className="cart-page__bottom-actions">
                <Link to="/shop">← NASTAVITE KUPOVINU</Link>

                <button type="button" onClick={clearCart}>
                  ISPRAZNI KORPU
                </button>
              </div>
            </section>

            <aside className="cart-summary">
              <span className="cart-summary__eyebrow">ORDER SUMMARY</span>

              <h2>Pregled narudžbe</h2>

              <div className="cart-summary__row">
                <span>Proizvodi ({cartCount})</span>
                <strong>{formatPriceKM(subtotal)}</strong>
              </div>

              <div className="cart-summary__row">
                <span>Dostava</span>
                <span>Obračun naknadno</span>
              </div>

              <div className="cart-summary__divider" />

              <div className="cart-summary__total">
                <span>UKUPNO</span>
                <strong>{formatPriceKM(subtotal)}</strong>
              </div>

              <p className="cart-summary__note">
                Prikazani iznos predstavlja međuzbir proizvoda. Dostava i
                eventualni dodatni troškovi nisu uključeni.
              </p>

              <Button variant="primary" fullWidth disabled>
                NASTAVAK NA PLAĆANJE
              </Button>

              <span className="cart-summary__secure">
                SECURE CHECKOUT / ORVÉN
              </span>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
