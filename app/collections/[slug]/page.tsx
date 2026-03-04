// app/collections/[slug]/page.tsx
import { cosmic } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import { Collection, Product } from '@/types';
import { notFound } from 'next/navigation';

export const revalidate = 60;

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // 1. Fetch collection details
  let collection: Collection | null = null;
  
  try {
    const cResponse = await cosmic.objects.findOne({
      type: 'collections',
      slug
    });
    collection = cResponse.object as Collection;
  } catch (e) {
    notFound();
  }

  if (!collection) return notFound();

  // 2. Fetch products in this collection
  // Query by the collection ID in the 'metadata.collection' object relation
  const pResponse = await cosmic.objects.find({
    type: 'products',
    'metadata.collection': collection.id
  }).depth(1).catch(() => ({ objects: [] }));

  const products = (pResponse.objects || []) as Product[];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Collection Header */}
      <div className="relative rounded-2xl overflow-hidden bg-gray-900 text-white mb-12 min-h-[300px] flex items-center justify-center text-center">
        {collection.metadata.cover_image && (
          <img 
            src={`${collection.metadata.cover_image.imgix_url}?w=1200&h=400&fit=crop&auto=format,compress`} 
            alt={collection.title}
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        )}
        <div className="relative z-10 max-w-2xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{collection.title}</h1>
          <p className="text-lg text-gray-200">{collection.metadata.description}</p>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">No products found in this collection yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}