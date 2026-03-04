import Link from 'next/link';
import { cosmic } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CollectionCard from '@/components/CollectionCard';
import { Product, Collection } from '@/types';
import { ArrowRight } from 'lucide-react';

export const revalidate = 60;

export default async function Home() {
  // Fetch featured data
  const [productsData, collectionsData] = await Promise.all([
    cosmic.objects.find({ type: 'products' }).limit(4).depth(1),
    cosmic.objects.find({ type: 'collections' }).limit(3)
  ]).catch(() => [{ objects: [] }, { objects: [] }]); // Basic error handling

  const products = (productsData.objects || []) as Product[];
  const collections = (collectionsData.objects || []) as Collection[];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           {/* Fallback pattern or use a hero image if available */}
           <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-700 to-gray-900" />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Elevate Your Everyday
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
              Discover a curated selection of premium products designed for modern living. Quality, functionality, and style in every detail.
            </p>
            <div className="flex gap-4">
              <Link href="/products" className="bg-white text-gray-900 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
                Shop All
              </Link>
              <Link href="/collections" className="border border-white/30 text-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition-colors">
                View Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold">Curated Collections</h2>
          <Link href="/collections" className="text-sm font-medium text-gray-600 hover:text-black flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map(collection => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold">Trending Now</h2>
          <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-black flex items-center">
            Shop All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Newsletter / CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-primary-50 rounded-2xl p-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay in the Loop</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Subscribe to our newsletter for exclusive offers, new arrivals, and design inspiration.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 rounded-md border-gray-300 focus:border-black focus:ring-black"
            />
            <button className="bg-black text-white px-6 py-2 rounded-md font-medium hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}