import { COLLECTIONS, PRODUCTS } from "@/data/catalog";
import { Collection, Product } from "@/types/catalog";
import { getCollectionProducts } from "@/lib/collections";

export interface ProductQueryParams {
  collection?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "featured" | "price-asc" | "price-desc" | "rating" | "discount";
  tag?: string;
}

export function getAllCollections(): Collection[] {
  return COLLECTIONS.map((collection) => ({
    ...collection,
    productCount: getCollectionProducts(collection.handle).length,
  }));
}

export function getCollectionByHandle(handle: string): Collection | undefined {
  const collection = COLLECTIONS.find((entry) => entry.handle === handle);
  return collection && { ...collection, productCount: getCollectionProducts(handle).length };
}

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function queryProducts(params: ProductQueryParams = {}): Product[] {
  const { collection, search, minPrice, maxPrice, sort = "featured", tag } = params;

  const products = collection ? getCollectionProducts(collection) : PRODUCTS;
  return filterProducts(products, { search, minPrice, maxPrice, sort, tag });
}

export function filterProducts(
  products: Product[],
  { search, minPrice, maxPrice, sort = "featured", tag }: Omit<ProductQueryParams, "collection">,
): Product[] {
  const query = normalizeSearch(search ?? "");
  const list = products.filter((product) => {
    if (tag && !product.tags.includes(tag.toLowerCase())) return false;

    if (query) {
      const text = [
        product.title,
        product.handle,
        product.category,
        product.description,
        ...product.tags,
        ...product.variants.map((variant) => variant.label),
      ].join(" ");
      if (!normalizeSearch(text).includes(query)) return false;
    }

    const basePrice = product.variants[0]?.price ?? 0;
    if (typeof minPrice === "number" && basePrice < minPrice) return false;
    if (typeof maxPrice === "number" && basePrice > maxPrice) return false;
    return true;
  });

  switch (sort) {
    case "price-asc":
      return list.sort(
        (a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0)
      );
    case "price-desc":
      return list.sort(
        (a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0)
      );
    case "rating":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "discount":
      return list.sort((a, b) => {
        const da = a.variants[0]?.compareAtPrice
          ? (a.variants[0].compareAtPrice - a.variants[0].price) / a.variants[0].compareAtPrice
          : 0;
        const db = b.variants[0]?.compareAtPrice
          ? (b.variants[0].compareAtPrice - b.variants[0].price) / b.variants[0].compareAtPrice
          : 0;
        return db - da;
      });
    case "featured":
      return list;
  }
}

function normalizeSearch(text: string) {
  return text.trim().toLowerCase()
    .replace(/\b(anjir|anjeer)\b/g, "anjeer")
    .replace(/\b(kismis|kishmish)\b/g, "kishmish")
    .replace(/\b(khajoor|khajur)\b/g, "khajur")
    .replace(/\b(munakka|munnaka)\b/g, "munakka")
    .replace(/\b(\d+)\s*(gms?|kg)\b/g, "$1$2")
    .replace(/(\d+)gms?\b/g, "$1g");
}
