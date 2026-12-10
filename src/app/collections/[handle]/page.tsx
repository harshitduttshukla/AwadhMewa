import { MarketplaceView } from "@/components/MarketplaceView";
import { COLLECTIONS } from "@/data/catalog";
import { getCollectionByHandle } from "@/lib/catalog-service";
import { breadcrumbSchema, collectionCanonicalPath, collectionMetadata, collectionPath, jsonLd } from "@/lib/seo";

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

export async function generateMetadata({ params, searchParams }: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  if (!collection) {
    return {
      title: "Dry Fruits Collection | Awadh Mewa",
      robots: { index: false, follow: true },
    };
  }
  const query = await searchParams;
  const noindex = Object.keys(query).some((key) =>
    /^(q|search|sort(?:_by)?|tag|minPrice|maxPrice|filter.*)$/i.test(key)
  );

  return collectionMetadata(collection, noindex);
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  const { q } = await searchParams;

  return (
    <>
      {collection && collectionCanonicalPath(handle) !== "/" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Collections", path: collectionPath("dry-fruits") },
            { name: collection.title, path: collectionPath(handle) },
          ]))}
        />
      )}
      <MarketplaceView initialCollection={handle || "dry-fruits"} initialSearch={q ?? ""} />
    </>
  );
}
