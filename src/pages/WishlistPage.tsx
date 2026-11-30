import { Link } from "react-router-dom";

import { MOCK_WATCHES, formatPriceKM } from "../data/watches";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import Button from "../components/common/Button";

const WishlistPage = () => {
  const { items, wishlistCount, removeFromWishlist } = useWishlist();

  const { addToCart } = useCart();

  const watches = items
    .map((item) => MOCK_WATCHES.find((watch) => watch.id === item.watchId))
    .filter((watch) => watch !== undefined);

  return (
    <main className="wishlist-page">
      <div className="wishlist-page__container">
        <header className="wishlist-page__header">
          <span className="wishlist-page__eyebrow">
            ORVÉN / PERSONAL COLLECTION
          </span>

          <h1>Wishlist</h1>

          <p>Satovi koje ste izdvojili i sačuvali za neki poseban trenutak.</p>

          <span className="wishlist-page__count">
            {wishlistCount} SAČUVANIH MODELA
          </span>
        </header>

        {watches.length === 0 ? (
          <section className="wishlist-page__empty">
            <span className="wishlist-page__empty-symbol">♡</span>

            <h2>Vaša lista želja je prazna</h2>

            <p>
              Sačuvajte modele koji su privukli vašu pažnju i vratite im se kada
              poželite.
            </p>

            <Link to="/shop">
              <Button variant="primary">OTKRIJTE KOLEKCIJU</Button>
            </Link>
          </section>
        ) : (
          <section className="wishlist-grid">
            {watches.map((watch) => {
              const variant = watch.variants[0];
              const available = watch.variants.some((entry) => entry.stock > 0);

              return (
                <article className="wishlist-card" key={watch.id}>
                  <div className="wishlist-card__image">
                    <Link to={`/product/${watch.slug}`}>
                      <img
                        src={variant.images[0]}
                        alt={`${watch.brand} ${watch.name}`}
                      />
                    </Link>

                    <button
                      type="button"
                      className="wishlist-card__remove"
                      aria-label={`Ukloni ${watch.name} iz liste želja`}
                      onClick={() => removeFromWishlist(watch.id)}
                    >
                      ×
                    </button>

                    {watch.isNew && (
                      <span className="wishlist-card__badge">NEW ARRIVAL</span>
                    )}
                  </div>

                  <div className="wishlist-card__content">
                    <span className="wishlist-card__brand">{watch.brand}</span>

                    <Link
                      to={`/product/${watch.slug}`}
                      className="wishlist-card__name"
                    >
                      {watch.name}
                    </Link>

                    <span className="wishlist-card__price">
                      {formatPriceKM(watch.price)}
                    </span>

                    <span
                      className={`wishlist-card__availability ${
                        available
                          ? "wishlist-card__availability--available"
                          : ""
                      }`}
                    >
                      {available ? "DOSTUPNO" : "TRENUTNO NEDOSTUPNO"}
                    </span>

                    <Button
                      variant="secondary"
                      fullWidth
                      disabled={!available}
                      onClick={() =>
                        addToCart(
                          watch.id,
                          watch.variants.find((entry) => entry.stock > 0)!.id,
                        )
                      }
                    >
                      DODAJ U KORPU
                    </Button>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
};

export default WishlistPage;
