import { notFound } from "next/navigation";
import { MarketplaceView } from "@/components/MarketplaceView";
import { COLLECTIONS } from "@/data/catalog";
import { getCollectionByHandle, queryProducts } from "@/lib/catalog-service";
import {
  breadcrumbSchema,
  collectionCanonicalPath,
  collectionMetadata,
  collectionPath,
  collectionSchema,
  jsonLd,
} from "@/lib/seo";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{
    q?: string;
    [key: string]: string | string[] | undefined;
  }>;
}

export async function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ handle: col.handle }));
}

export async function generateMetadata({
  params,
  searchParams,
}: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  if (!collection) {
    return {
      title: "Collection Not Found | Awadh Mewa",
      robots: { index: false, follow: false },
    };
  }
  const query = await searchParams;
  const noindex = Object.keys(query).some((key) =>
    /^(q|search|sort(?:_by)?|tag|minPrice|maxPrice|filter.*)$/i.test(key)
  );

  return collectionMetadata(collection, noindex);
}

export default async function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  if (!collection) notFound();

  const { q } = await searchParams;
  const collectionProducts = queryProducts({ collection: handle });

  return (
    <>
      {collectionCanonicalPath(handle) !== "/" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Dry Fruits", path: "/" },
              { name: collection.title, path: collectionPath(handle) },
            ])
          )}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          collectionSchema(collection, collectionProducts)
        )}
      />
      <MarketplaceView
        initialCollection={handle || "dry-fruits"}
        initialSearch={q ?? ""}
      />
    </>
  );
}
