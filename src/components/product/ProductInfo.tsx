import ProductVariants from "./ProductVariants";
import ProductAvailability from "./ProductAvailability";
import Button from "../../components/common/Button";
import type { Watch, WatchVariant } from "../../types";
import { formatPriceKM } from "../../data/watches";

interface ProductInfoProps {
  watch: Watch;
  selectedVariant: WatchVariant;
  onVariantChange: (variant: WatchVariant) => void;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  isInWishlist: boolean;
}

export default function ProductInfo({
  watch,
  selectedVariant,
  onVariantChange,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}: ProductInfoProps) {
  const isAvailable = selectedVariant.stock > 0;

  return (
    <div className="product-info">
      <div className="product-info__breadcrumb">
        <span>ORVÉN</span>
        <span>/</span>
        <span>{watch.brand}</span>
        <span>/</span>
        <span>{watch.name}</span>
      </div>

      <div className="product-info__heading">
        <span className="product-info__brand">{watch.brand}</span>

        <h1>{watch.name}</h1>

        {watch.tagline && (
          <p className="product-info__tagline">{watch.tagline}</p>
        )}
      </div>

      <div className="product-info__price">
        <strong>{formatPriceKM(watch.price)}</strong>

        {watch.oldPrice && <span>{formatPriceKM(watch.oldPrice)}</span>}
      </div>

      <div className="product-info__separator" />

      <ProductVariants
        variants={watch.variants}
        selectedVariant={selectedVariant}
        onChange={onVariantChange}
      />

      <ProductAvailability stock={selectedVariant.stock} />

      <div className="product-info__actions">
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          onClick={onAddToCart}
          disabled={!isAvailable}
          className="product-info__cart-button"
          rightIcon={<span aria-hidden="true">↗</span>}
        >
          {isAvailable ? "DODAJ U KORPU" : "NEDOSTUPNO"}
        </Button>

        <button
          type="button"
          className={`product-info__wishlist-button ${
            isInWishlist ? "product-info__wishlist-button--active" : ""
          }`}
          onClick={onToggleWishlist}
          aria-pressed={isInWishlist}
          aria-label={
            isInWishlist ? "Ukloni iz liste želja" : "Dodaj na listu želja"
          }
        >
          <span aria-hidden="true">{isInWishlist ? "♥" : "♡"}</span>
        </button>
      </div>

      <div className="product-info__note">
        <span>ORVÉN</span>
        <p>
          Pažljivo odabrani satovi. Bezvremenski dizajn. Izuzetna preciznost.
        </p>
      </div>
    </div>
  );
}
