import type { MetadataRoute } from "next";
import { COLLECTIONS, PRODUCTS } from "@/data/catalog";
import { absoluteUrl, collectionCanonicalPath, productPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    "/",
    ...COLLECTIONS.map(({ handle }) => collectionCanonicalPath(handle)),
    ...PRODUCTS.map(({ handle }) => productPath(handle)),
  ]);
  return [...paths].map((path) => ({ url: absoluteUrl(path) }));
}
