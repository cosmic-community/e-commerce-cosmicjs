import { cosmic } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

export const revalidate = 60;

export default async function ProductsPage() {
  const data = await cosmic.objects
    .find({ type: 'products' })
    .depth(1)
    .catch(() => ({ objects: [] }));

  const products = (data.objects || []) as Product[];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">All Products</h1>
        <p className="text-gray-500">Explore our complete catalog of premium items.</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">No products found.</p>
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