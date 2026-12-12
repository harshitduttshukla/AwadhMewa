import type { MetadataRoute } from "next";
import { COLLECTIONS, PRODUCTS } from "@/data/catalog";
import {
  CATALOG_LAST_MODIFIED,
  absoluteUrl,
  collectionCanonicalPath,
  productPath,
} from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    "/",
    ...COLLECTIONS.map(({ handle }) => collectionCanonicalPath(handle)),
    ...PRODUCTS.map(({ handle }) => productPath(handle)),
  ]);
  return [...paths].map((path) => ({
    url: absoluteUrl(path),
    lastModified: CATALOG_LAST_MODIFIED,
  }));
}
