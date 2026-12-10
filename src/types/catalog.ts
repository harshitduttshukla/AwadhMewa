export interface ProductVariant {
  id: string;
  label: string;
  grams: number;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  sku: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  category: string;
  categoryHandle: string;
  badge?: string | null;
  rating: number;
  reviewCount: number;
  origin?: string;
  shelfLife?: string;
  description: string;
  highlights: string[];
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  isBestSeller?: boolean;
  isFeatured?: boolean;
}

export interface Collection {
  handle: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  productId: string;
  handle: string;
  title: string;
  image: string;
  variantId: string;
  variantLabel: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
}

export interface NavCategory {
  label: string;
  handle: string;
  badge?: string | null;
  megaLinks?: { label: string; handle: string }[];
  promo?: {
    kicker: string;
    title: string;
    text: string;
    image: string;
    href: string;
  };
}
