'use server'

import { cosmic } from './cosmic';
import { revalidatePath } from 'next/cache';

export async function submitReview(formData: FormData) {
  const rating = formData.get('rating') as string;
  const comment = formData.get('comment') as string;
  const reviewerName = formData.get('reviewer_name') as string;
  const productId = formData.get('product_id') as string;
  const productSlug = formData.get('product_slug') as string;

  if (!rating || !comment || !reviewerName || !productId) {
    return { success: false, message: 'All fields are required' };
  }

  // Map numeric value to the key expected by Cosmic (1 -> '1', 5 -> '5')
  // The content model expects keys '1', '2', '3', '4', '5'
  const validRatings = ['1', '2', '3', '4', '5'];
  if (!validRatings.includes(rating)) {
     return { success: false, message: 'Invalid rating value' };
  }

  try {
    await cosmic.objects.insertOne({
      title: `${reviewerName} on ${new Date().toISOString()}`,
      type: 'reviews',
      metadata: {
        rating: rating, // The select-dropdown key
        comment: comment,
        reviewer_name: reviewerName,
        product: productId // Relation ID
      }
    });

    revalidatePath(`/products/${productSlug}`);
    return { success: true, message: 'Review submitted successfully!' };
  } catch (error) {
    console.error('Error submitting review:', error);
    return { success: false, message: 'Failed to submit review. Please try again.' };
  }
}