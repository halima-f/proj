export default function ReviewList({ reviews }) {
  return (
    <div className="space-y-4 mt-6">
      <h4 className="text-sm font-medium uppercase tracking-wider">REVIEWS</h4>
      {reviews.length === 0 ? (
        <p className="text-gray-500 text-sm">No reviews yet. Be the first to review!</p>
      ) : (
        reviews.map((review, index) => (
          <div key={index} className="border-b border-gray-100 pb-4">
            <div className="flex items-center mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-xs ${i < review.rating ? 'text-black' : 'text-gray-300'}`}>•</span>
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-2">{review.userEmail}</span>
            </div>
            <p className="text-sm">{review.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}