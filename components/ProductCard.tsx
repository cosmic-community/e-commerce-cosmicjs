import Link from 'next/link';
import { Product } from '@/types';
import clsx from 'clsx';

export default function ProductCard({ product }: { product: Product }) {
  const { title, slug, metadata } = product;
  const isAvailable = metadata?.in_stock ?? true;

  return (
    <Link href={`/products/${slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-gray-100 mb-4">
        {metadata?.main_image?.imgix_url ? (
          <img
            src={`${metadata.main_image.imgix_url}?w=600&h=750&fit=crop&auto=format,compress`}
            alt={title}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">No Image</div>
        )}
        
        {!isAvailable && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 text-xs font-medium text-red-600 rounded">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary-700 transition-colors">
            {title}
          </h3>
          {metadata?.collection && (
            <p className="mt-1 text-xs text-gray-500">{metadata.collection.title}</p>
          )}
        </div>
        <p className="text-sm font-medium text-gray-900">
          ${metadata?.price?.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}