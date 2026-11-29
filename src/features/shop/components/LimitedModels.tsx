import type { Watch } from "../../../types/watch";
import ProductGrid from "./ProductGrid";

interface LimitedModelsProps {
  watches: Watch[];
}

const LimitedModels = ({ watches }: LimitedModelsProps) => {
  if (watches.length === 0) return null;

  return (
    <section className="limited-models section-spacing">
      <div className="limited-models__intro">
        <div>
          <span className="section-eyebrow">EXCLUSIVE SELECTION</span>

          <h2>
            LIMITED <span>EDITIONS</span>
          </h2>

          <p>
            Posebni časovnici u ograničenom broju primjeraka. Za one koji cijene
            rijetkost i autentičnost.
          </p>
        </div>

        <span className="limited-models__mark">L.E.</span>
      </div>

      <ProductGrid watches={watches} />
    </section>
  );
};

export default LimitedModels;
