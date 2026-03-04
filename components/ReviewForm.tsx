'use client'

import { useState } from 'react';
import { submitReview } from '@/lib/actions';
import StarRating from './StarRating';
import { Loader2 } from 'lucide-react';

export default function ReviewForm({ productId, productSlug }: { productId: string, productSlug: string }) {
  const [rating, setRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    formData.append('rating', rating.toString());
    formData.append('product_id', productId);
    formData.append('product_slug', productSlug);

    const result = await submitReview(formData);
    
    setIsSubmitting(false);
    setMessage({
      text: result.message,
      type: result.success ? 'success' : 'error'
    });

    if (result.success) {
      (event.target as HTMLFormElement).reset();
      setRating(5);
    }
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
      
      {message && (
        <div className={`p-4 mb-4 rounded text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
          <div className="flex items-center gap-4">
            <StarRating rating={rating} onRate={setRating} interactive size="lg" />
            <span className="text-sm text-gray-500 font-medium">{rating} Stars</span>
          </div>
        </div>

        <div>
          <label htmlFor="reviewer_name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
          <input
            type="text"
            id="reviewer_name"
            name="reviewer_name"
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
          <textarea
            id="comment"
            name="comment"
            rows={4}
            required
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-black focus:ring-black sm:text-sm"
            placeholder="Tell us what you think about this product..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
              Submitting...
            </>
          ) : (
            'Submit Review'
          )}
        </button>
      </form>
    </div>
  );
}