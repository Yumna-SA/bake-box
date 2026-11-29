import ReviewCard from './ReviewCard';
import { reviews } from '../../data/reviews.js';

function ReviewSection() {
  if (reviews.length === 0) {
    return (
      <section className="reviews" id="reviews">
        <h2>What students say</h2>
        <p>No reviews yet. Be the first!</p>
      </section>
    );
  }

  let total = 0;
  for (let i = 0; i < reviews.length; i++) {
    total = total + reviews[i].rating;
  }
  const average = total / reviews.length;

  return (
    <section className="reviews" id="reviews">
      <h2>What students say</h2>
      <p>Average rating: {average}</p>
      <div className="review-row">
        {reviews.map((r) => (
          <ReviewCard
            key={r.id}
            name={r.name}
            rating={r.rating}
            comment={r.comment}
          />
        ))}
      </div>
    </section>
  );
}

export default ReviewSection;