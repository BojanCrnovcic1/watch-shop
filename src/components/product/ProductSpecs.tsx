import type { WatchSpecs } from "../../types";

const specLabels: { key: keyof WatchSpecs; label: string }[] = [
  { key: "movement", label: "Mehanizam" },
  { key: "caliber", label: "Kalibar" },
  { key: "powerReserve", label: "Rezerva snage" },
  { key: "caseMaterial", label: "Materijal kućišta" },
  { key: "caseDiameter", label: "Prečnik kućišta" },
  { key: "caseThickness", label: "Debljina kućišta" },
  { key: "glass", label: "Staklo" },
  { key: "waterResistance", label: "Vodootpornost" },
  { key: "strapMaterial", label: "Materijal narukvice" },
];

interface ProductSpecsProps {
  specs: WatchSpecs;
}

export default function ProductSpecs({ specs }: ProductSpecsProps) {
  const availableSpecs = specLabels.filter(({ key }) => {
    return Boolean(specs[key]);
  });

  return (
    <section className="product-specs">
      <div className="product-details-heading">
        <span>TECHNICAL DETAILS</span>
        <h2>
          Specifikacije <em>sata</em>
        </h2>
      </div>

      <div className="product-specs__list">
        {availableSpecs.map(({ key, label }) => (
          <div className="product-specs__row" key={key}>
            <span>{label}</span>
            <strong>{specs[key]}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
