interface ProductAvailabilityProps {
  stock: number;
}

export default function ProductAvailability({
  stock,
}: ProductAvailabilityProps) {
  const isAvailable = stock > 0;

  return (
    <div
      className={`product-availability ${
        isAvailable
          ? "product-availability--available"
          : "product-availability--unavailable"
      }`}
    >
      <span className="product-availability__indicator" />

      <div className="product-availability__text">
        <strong>{isAvailable ? "Dostupno" : "Trenutno nedostupno"}</strong>

        <span>
          {isAvailable
            ? stock === 1
              ? "Posljednji primjerak"
              : `Na stanju: ${stock} komada`
            : "Ova varijanta trenutno nije na stanju"}
        </span>
      </div>
    </div>
  );
}
