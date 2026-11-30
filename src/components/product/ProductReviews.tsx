import type { WatchReview } from "../../types/watch";

interface ProductReviewsProps {
  reviews: WatchReview[];
}

export default function ProductReviews({ reviews }: ProductReviewsProps) {
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  return (
    <section className="product-reviews">
      <div className="product-details-heading">
        <span>CLIENT EXPERIENCES</span>
        <h2>
          Utisci <em>kupaca</em>
        </h2>
      </div>

      {reviews.length > 0 ? (
        <>
          <div className="product-reviews__summary">
            <strong>{averageRating.toFixed(1)}</strong>

            <div>
              <div
                className="product-reviews__stars"
                aria-label={`Ocjena ${averageRating.toFixed(1)} od 5`}
              >
                {"★".repeat(Math.round(averageRating))}
                {"☆".repeat(5 - Math.round(averageRating))}
              </div>

              <span>
                Na osnovu {reviews.length}{" "}
                {reviews.length === 1 ? "recenzije" : "recenzija"}
              </span>
            </div>
          </div>

          <div className="product-reviews__list">
            {reviews.map((review) => (
              <article className="product-reviews__item" key={review.id}>
                <div className="product-reviews__item-top">
                  <div>
                    <h3>{review.author}</h3>
                    <span>{review.date}</span>
                  </div>

                  <div className="product-reviews__stars">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                </div>

                <p>{review.comment}</p>

                {review.verifiedPurchase && (
                  <span className="product-reviews__verified">
                    <span>✓</span> VERIFIKOVANA KUPOVINA
                  </span>
                )}
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="product-reviews__empty">Ovaj model još nema recenzija.</p>
      )}
    </section>
  );
}
