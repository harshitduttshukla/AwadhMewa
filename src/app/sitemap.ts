import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/catalog";
import { GUIDES, guideUrl } from "@/data/guides";
import { getAllCollections } from "@/lib/catalog-service";
import { collectionUrl, INDEXABLE_COLLECTIONS } from "@/lib/collections";
import { productUrl } from "@/lib/product-urls";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/ordering",
    ...GUIDES.map((guide) => guideUrl(guide.handle)),
    ...getAllCollections()
      .filter((collection) => INDEXABLE_COLLECTIONS.includes(collection.handle))
      .map((collection) => collectionUrl(collection.handle)),
    ...PRODUCTS.map((product) => productUrl(product.handle)),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
