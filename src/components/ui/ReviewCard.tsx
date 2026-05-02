interface ReviewCardProps {
  review: {
    id: string;
    name: string;
    country: string;
    rating: number;
    comment: string;
    createdAt: Date;
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
      {/* Stars */}
      <div className="flex items-center space-x-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${star <= review.rating ? "text-gold-400" : "text-stone-200"}`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <div className="relative mb-4">
        <svg className="absolute -top-1 -left-1 w-8 h-8 text-stone-100" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
        </svg>
        <p className="text-stone-600 leading-relaxed pl-6">
          {review.comment}
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center space-x-3 pt-4 border-t border-stone-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mountain-400 to-earth-400 flex items-center justify-center text-white font-bold text-sm">
          {review.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-medium text-stone-900 text-sm">{review.name}</p>
          <p className="text-stone-400 text-xs">{review.country}</p>
        </div>
      </div>
    </div>
  );
}
