export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface BaseCosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  created_at: string;
  modified_at: string;
}

export interface Collection extends BaseCosmicObject {
  type: 'collections';
  metadata: {
    description: string;
    cover_image: CosmicImage;
  };
}

export interface Product extends BaseCosmicObject {
  type: 'products';
  metadata: {
    price: number;
    description: string;
    collection?: Collection;
    main_image: CosmicImage;
    gallery?: CosmicImage[];
    in_stock: boolean;
  };
}

export interface Review extends BaseCosmicObject {
  type: 'reviews';
  metadata: {
    rating: '5' | '4' | '3' | '2' | '1';
    comment: string;
    reviewer_name: string;
    product?: Product; // Relation
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}