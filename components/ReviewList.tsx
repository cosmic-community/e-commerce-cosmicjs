import { Review } from '@/types';
import StarRating from './StarRating';
import { User } from 'lucide-react';

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500">No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="bg-gray-100 rounded-full p-2">
                <User className="w-4 h-4 text-gray-500" />
              </div>
              <span className="font-medium text-gray-900">{review.metadata.reviewer_name}</span>
            </div>
            <span className="text-xs text-gray-500">
              {new Date(review.created_at).toLocaleDateString()}
            </span>
          </div>
          
          <div className="mb-2">
            <StarRating rating={parseInt(review.metadata.rating)} size="sm" />
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed">
            {review.metadata.comment}
          </p>
        </div>
      ))}
    </div>
  );
}