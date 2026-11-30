import ProductGrid from "../../features/shop/components/ProductGrid";
import type { Watch } from "../../types";

interface RelatedProductsProps {
  watches: Watch[];
}

export default function RelatedProducts({ watches }: RelatedProductsProps) {
  if (watches.length === 0) return null;

  return (
    <section className="related-products">
      <div className="home-container">
        <div className="product-details-heading">
          <span>YOU MAY ALSO LIKE</span>
          <h2>
            Slični <em>modeli</em>
          </h2>
        </div>

        <ProductGrid watches={watches} />
      </div>
    </section>
  );
}
