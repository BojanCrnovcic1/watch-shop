import type { WatchVariant } from "../../types";

interface ProductVariantsProps {
  variants: WatchVariant[];
  selectedVariant: WatchVariant;
  onChange: (variant: WatchVariant) => void;
}

export default function ProductVariants({
  variants,
  selectedVariant,
  onChange,
}: ProductVariantsProps) {
  return (
    <div className="product-variants">
      <div className="product-variants__heading">
        <span>BOJA / VARIJANTA</span>
        <strong>{selectedVariant.colorName}</strong>
      </div>

      <div className="product-variants__options">
        {variants.map((variant) => (
          <button
            type="button"
            key={variant.id}
            className={`product-variants__option ${
              selectedVariant.id === variant.id
                ? "product-variants__option--active"
                : ""
            }`}
            onClick={() => onChange(variant)}
            aria-label={`Izaberi varijantu ${variant.colorName}`}
            aria-pressed={selectedVariant.id === variant.id}
            title={variant.colorName}
          >
            <span
              className="product-variants__swatch"
              style={{ backgroundColor: variant.hexCode }}
            />
          </button>
        ))}
      </div>

      <span className="product-variants__sku">SKU: {selectedVariant.sku}</span>
    </div>
  );
}
