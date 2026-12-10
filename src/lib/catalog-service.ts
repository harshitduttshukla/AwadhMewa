import { COLLECTIONS, PRODUCTS } from "@/data/catalog";
import { Collection, Product } from "@/types/catalog";

export interface ProductQueryParams {
  collection?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "featured" | "price-asc" | "price-desc" | "rating" | "discount";
  tag?: string;
}

export function getAllCollections(): Collection[] {
  return COLLECTIONS;
}

export function getCollectionByHandle(handle: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.handle === handle);
}

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function queryProducts(params: ProductQueryParams = {}): Product[] {
  const { collection, search, minPrice, maxPrice, sort = "featured", tag } = params;

  let list = PRODUCTS.filter((product) => {
    if (collection && collection !== "dry-fruits" && product.categoryHandle !== collection) {
      return false;
    }

    if (tag && !product.tags.includes(tag.toLowerCase())) {
      return false;
    }

    if (search && search.trim().length > 0) {
      const q = search.trim().toLowerCase();
      const hay = `${product.title} ${product.category} ${product.tags.join(" ")} ${product.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    const basePrice = product.variants[0]?.price ?? 0;
    if (typeof minPrice === "number" && basePrice < minPrice) return false;
    if (typeof maxPrice === "number" && basePrice > maxPrice) return false;

    return true;
  });

  switch (sort) {
    case "price-asc":
      list = [...list].sort(
        (a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0)
      );
      break;
    case "price-desc":
      list = [...list].sort(
        (a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0)
      );
      break;
    case "rating":
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "discount":
      list = [...list].sort((a, b) => {
        const da = a.variants[0]?.compareAtPrice
          ? (a.variants[0].compareAtPrice - a.variants[0].price) / a.variants[0].compareAtPrice
          : 0;
        const db = b.variants[0]?.compareAtPrice
          ? (b.variants[0].compareAtPrice - b.variants[0].price) / b.variants[0].compareAtPrice
          : 0;
        return db - da;
      });
      break;
    case "featured":
    default:
      break;
  }

  return list;
}
