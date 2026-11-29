import { Link } from "react-router-dom";

import type { Watch } from "../../../types/watch";
import { formatPriceKM } from "../../../data/watches";

interface ProductCardProps {
  watch: Watch;
}

const ProductCard = ({ watch }: ProductCardProps) => {
  const image = watch.variants[0]?.images[0];

  return (
    <article className="product-card">
      <Link
        to={`/product/${watch.slug}`}
        className="product-card__link"
        aria-label={`Pogledaj ${watch.brand} ${watch.name}`}
      >
        <div className="product-card__image-wrapper">
          {image ? (
            <img
              src={image}
              alt={`${watch.brand} ${watch.name}`}
              className="product-card__image"
              loading="lazy"
            />
          ) : (
            <div className="product-card__image-placeholder">ORVÉN</div>
          )}

          <div className="product-card__badges">
            {watch.isNew && (
              <span className="product-card__badge">NOVITET</span>
            )}

            {watch.isLimited && (
              <span className="product-card__badge product-card__badge--limited">
                LIMITED EDITION
              </span>
            )}
          </div>

          <span className="product-card__view">
            POGLEDAJ MODEL
            <span aria-hidden="true">↗</span>
          </span>
        </div>

        <div className="product-card__content">
          <span className="product-card__brand">{watch.brand}</span>

          <h3 className="product-card__name">{watch.name}</h3>

          <p className="product-card__tagline">{watch.tagline}</p>

          <div className="product-card__footer">
            <span className="product-card__price">
              {formatPriceKM(watch.price)}
            </span>

            {watch.oldPrice && (
              <span className="product-card__old-price">
                {formatPriceKM(watch.oldPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
