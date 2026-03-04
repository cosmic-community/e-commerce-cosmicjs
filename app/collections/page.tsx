import { cosmic } from '@/lib/cosmic';
import CollectionCard from '@/components/CollectionCard';
import { Collection } from '@/types';

export const revalidate = 60;

export default async function CollectionsPage() {
  const data = await cosmic.objects
    .find({ type: 'collections' })
    .catch(() => ({ objects: [] }));

  const collections = (data.objects || []) as Collection[];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Collections</h1>
        <p className="text-gray-500">Curated sets for every need.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map(collection => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </div>
  );
}