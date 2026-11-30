import { useEffect, useState } from "react";
import type { WatchVariant } from "../../types";

interface ProductGalleryProps {
  variant: WatchVariant;
  productName: string;
}

export default function ProductGallery({
  variant,
  productName,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [variant.id]);

  const images = variant.images;

  if (!images.length) {
    return (
      <div className="product-gallery product-gallery--empty">
        <span>ORVÉN</span>
      </div>
    );
  }

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <img
          key={`${variant.id}-${activeImage}`}
          src={images[activeImage]}
          alt={`${productName} — fotografija ${activeImage + 1}`}
          className="product-gallery__main-image"
        />

        <span className="product-gallery__counter">
          {String(activeImage + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
      </div>

      {images.length > 1 && (
        <div className="product-gallery__thumbnails">
          {images.map((image, index) => (
            <button
              type="button"
              key={`${variant.id}-${image}-${index}`}
              className={`product-gallery__thumbnail ${
                activeImage === index
                  ? "product-gallery__thumbnail--active"
                  : ""
              }`}
              onClick={() => setActiveImage(index)}
              aria-label={`Prikaži fotografiju ${index + 1}`}
              aria-pressed={activeImage === index}
            >
              <img src={image} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
