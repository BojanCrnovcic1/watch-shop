import type { Watch } from "../../../types/watch";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  watches: Watch[];
  emptyMessage?: string;
}

const ProductGrid = ({
  watches,
  emptyMessage = "Trenutno nema proizvoda koji odgovaraju odabranim kriterijumima.",
}: ProductGridProps) => {
  if (watches.length === 0) {
    return (
      <div className="product-grid__empty">
        <span className="product-grid__empty-mark">ORVÉN</span>

        <p>{emptyMessage}</p>

        <span>Pokušajte sa drugim kriterijumima pretrage.</span>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {watches.map((watch) => (
        <ProductCard key={watch.id} watch={watch} />
      ))}
    </div>
  );
};

export default ProductGrid;
