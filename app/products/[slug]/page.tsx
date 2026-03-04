// app/products/[slug]/page.tsx
import { cosmic } from '@/lib/cosmic';
import { Product, Review } from '@/types';
import ReviewList from '@/components/ReviewList';
import ReviewForm from '@/components/ReviewForm';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const revalidate = 60;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Fetch product and reviews in parallel
  const [productData, reviewsData] = await Promise.all([
    cosmic.objects.findOne({
      type: 'products',
      slug
    }).depth(1),
    cosmic.objects.find({
      type: 'reviews',
      'metadata.product': await getProductId(slug) // Helper to get ID first if needed, but here we do 2-step
    }).depth(1)
  ]).catch(() => [null, { objects: [] }]);

  // Better approach: fetch product first, then reviews by ID
  let product = null;
  let reviews: Review[] = [];

  try {
    const pResponse = await cosmic.objects.findOne({
      type: 'products',
      slug
    }).depth(1);
    product = pResponse.object as Product;

    if (product) {
      const rResponse = await cosmic.objects.find({
        type: 'reviews',
        'metadata.product': product.id // Query by object relationship ID
      }).depth(1);
      reviews = (rResponse.objects || []) as Review[];
    }
  } catch (error) {
    console.error('Error fetching product data:', error);
  }

  if (!product) {
    notFound();
  }

  const { title, metadata } = product;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden">
            {metadata.main_image?.imgix_url && (
              <img
                src={`${metadata.main_image.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
                alt={title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {/* Gallery thumbnails would go here */}
          {metadata.gallery && metadata.gallery.length > 0 && (
             <div className="grid grid-cols-4 gap-4">
               {metadata.gallery.map((img, idx) => (
                 <div key={idx} className="aspect-square bg-gray-100 rounded-md overflow-hidden">
                   <img src={`${img.imgix_url}?w=200&h=200&fit=crop`} alt="" className="w-full h-full object-cover" />
                 </div>
               ))}
             </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <div className="mb-2">
            {metadata.collection && (
              <span className="text-sm font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                {metadata.collection.title}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">{title}</h1>
          <div className="text-2xl font-medium text-gray-900 mb-6">
            ${metadata.price.toFixed(2)}
          </div>

          <div className="prose prose-sm text-gray-600 mb-8">
            <ReactMarkdown>{metadata.description}</ReactMarkdown>
          </div>

          <div className="flex items-center gap-2 text-sm text-green-700 font-medium mb-8">
            {metadata.in_stock ? (
              <>
                <Check className="w-4 h-4" /> In Stock & Ready to Ship
              </>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>

          <button 
            disabled={!metadata.in_stock}
            className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
          >
            {metadata.in_stock ? 'Add to Cart' : 'Currently Unavailable'}
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-3xl mx-auto border-t border-gray-200 pt-16">
        <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <ReviewList reviews={reviews} />
          </div>
          <div>
            <ReviewForm productId={product.id} productSlug={product.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper needed because we can't await inside the promise.all cleanly for the ID dependency
async function getProductId(slug: string) {
  // Logic handled in main body
  return '';
}