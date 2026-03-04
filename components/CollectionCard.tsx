import Link from 'next/link';
import { Collection } from '@/types';
import { ArrowRight } from 'lucide-react';

export default function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link href={`/collections/${collection.slug}`} className="group relative block overflow-hidden rounded-xl bg-gray-100 aspect-[16/9]">
      {collection.metadata?.cover_image?.imgix_url && (
        <img
          src={`${collection.metadata.cover_image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={collection.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 flex flex-col justify-end">
        <h3 className="text-2xl font-bold text-white mb-2">{collection.title}</h3>
        <p className="text-gray-200 text-sm line-clamp-2 mb-4 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
          {collection.metadata?.description}
        </p>
        <div className="flex items-center text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
          Explore Collection <ArrowRight className="ml-2 w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}