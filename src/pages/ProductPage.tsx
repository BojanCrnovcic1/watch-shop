import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import type { Watch, WatchVariant } from "../types/watch";
import { MOCK_WATCHES } from "../data/watches";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import ProductSpecs from "../components/product/ProductSpecs";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const watch = useMemo(
    () => MOCK_WATCHES.find((item) => item.slug === slug),
    [slug],
  );

  const [selectedVariant, setSelectedVariant] = useState<WatchVariant | null>(
    null,
  );

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    setSelectedVariant(watch?.variants[0] ?? null);
  }, [watch]);

  const relatedWatches = useMemo(() => {
    if (!watch) return [];

    return watch.relatedWatchIds
      .map((id) => MOCK_WATCHES.find((item) => item.id === id))
      .filter((item): item is Watch => Boolean(item));
  }, [watch]);

  if (!watch) {
    return (
      <main className="product-page product-page--not-found">
        <div className="product-page__not-found">
          <span>ORVÉN — COLLECTION</span>
          <h1>Model nije pronađen.</h1>
          <p>
            Sat koji tražite trenutno nije dio naše kolekcije ili stranica više
            nije dostupna.
          </p>

          <Link to="/shop" className="product-page__back-link">
            NAZAD NA KOLEKCIJU <span>↗</span>
          </Link>
        </div>
      </main>
    );
  }

  if (!selectedVariant) {
    return (
      <main className="product-page product-page--not-found">
        <div className="product-page__not-found">
          <span>ORVÉN — COLLECTION</span>
          <h1>Varijante nisu dostupne.</h1>
          <p>Za ovaj model trenutno nema dostupnih varijanti.</p>
          <Link to="/shop" className="product-page__back-link">
            NAZAD NA KOLEKCIJU <span>↗</span>
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    if (selectedVariant.stock <= 0) return;

    addToCart(watch.id, selectedVariant.id);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(watch.id);
  };

  return (
    <main className="product-page">
      <div className="product-page__container">
        <Link to="/shop" className="product-page__back">
          <span aria-hidden="true">←</span>
          POVRATAK U KOLEKCIJU
        </Link>

        <section className="product-page__overview">
          <ProductGallery
            variant={selectedVariant}
            productName={`${watch.brand} ${watch.name}`}
          />

          <ProductInfo
            watch={watch}
            selectedVariant={selectedVariant}
            onVariantChange={setSelectedVariant}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isInWishlist={isInWishlist(watch.id)}
          />
        </section>

        <section className="product-description">
          <div className="product-details-heading">
            <span>THE STORY BEHIND THE WATCH</span>
            <h2>
              O ovom <em>modelu</em>
            </h2>
          </div>

          <p>{watch.description}</p>
        </section>

        <ProductSpecs specs={watch.specs} />

        <ProductReviews reviews={watch.reviews} />
      </div>

      <RelatedProducts watches={relatedWatches} />
    </main>
  );
}
