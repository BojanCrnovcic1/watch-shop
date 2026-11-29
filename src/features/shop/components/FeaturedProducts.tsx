import type { Watch } from "../../../types/watch";
import ProductGrid from "./ProductGrid";

interface FeaturedProductsProps {
  watches: Watch[];
}

const FeaturedProducts = ({ watches }: FeaturedProductsProps) => {
  if (watches.length === 0) return null;

  return (
    <section className="featured-products section-spacing">
      <div className="section-heading">
        <div className="section-heading__intro">
          <span className="section-eyebrow">THE LATEST ARRIVALS</span>

          <h2>
            NOVO U <span>ORVÉN</span>
          </h2>

          <p>
            Najnoviji modeli iz svijeta preciznog časovničarstva. Odabrani
            komadi koji spajaju tradiciju i savremeni dizajn.
          </p>
        </div>

        <span className="section-heading__index">01 / COLLECTION</span>
      </div>

      <ProductGrid watches={watches} />
    </section>
  );
};

export default FeaturedProducts;
