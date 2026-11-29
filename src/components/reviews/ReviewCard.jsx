function ReviewCard({ name, rating, comment }) {
  return (
    <div className="review">
      <b>{name}</b>
      <p className="stars">{"★".repeat(rating)}</p>
      <p>{comment}</p>
    </div>
  );
}

export default ReviewCard;