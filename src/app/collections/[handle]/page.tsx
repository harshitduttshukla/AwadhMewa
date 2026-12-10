import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, guideUrl } from "@/data/guides";
import { MarketplaceView } from "@/components/MarketplaceView";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Storefront } from "@/components/Storefront";
import { getAllCollections, getCollectionByHandle } from "@/lib/catalog-service";
import { categoryUrl, collectionUrl, getCollectionTitle, INDEXABLE_COLLECTIONS } from "@/lib/collections";
import { BRAND_NAME, breadcrumbSchema, pageMetadata } from "@/lib/seo";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params, searchParams }: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  if (!collection) notFound();
  const query = await searchParams;
  return pageMetadata({
    path: collectionUrl(handle),
    title: `${getCollectionTitle(handle, collection.title)} | ${BRAND_NAME}`,
    description: collection.description,
    image: collection.image,
    noindex: !INDEXABLE_COLLECTIONS.includes(handle)
      || Object.keys(query).some((key) => /^(q|search|sort|page|tag|minPrice|maxPrice|filter.*)$/i.test(key)),
  });
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);
  if (!collection) notFound();

  const { q } = await searchParams;
  const search = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const guides = GUIDES.filter((guide) => guide.links.some((link) => link.href === collectionUrl(handle)));
  const crumbs = [
    { label: "Home", path: "/" },
    ...(handle === "dry-fruits" ? [] : [{ label: "All Dry Fruits", path: collectionUrl("dry-fruits") }]),
    { label: collection.title, path: collectionUrl(handle) },
  ];

  return (
    <Storefront activeCollection={handle}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <section className="bg-[#FBF6EE] border-b border-[#EFE7DA]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#6E1C1C]">
            {search ? "Search Dry Fruits" : getCollectionTitle(handle, collection.title)}
          </h1>
          <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#4a443c]">{collection.description}</p>
          {handle === "pista" && (
            <p className="mt-2 text-sm">For unsalted kernels and slivers, see <Link href="/collections/green-pista" className="font-semibold text-[#8D2626] underline">Green Pista Kernels</Link>.</p>
          )}
        </div>
      </section>
      <nav aria-label="Shop collections" className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-4">
        <ul className="flex gap-2 overflow-x-auto pb-2">
          {getAllCollections().map((item) => (
            <li key={item.handle} className="shrink-0">
              <Link
                href={categoryUrl(item.handle)}
                aria-current={item.handle === handle ? "page" : undefined}
                className="block rounded-full border border-[#e3d8c6] px-3 py-2 text-sm font-semibold text-[#6E1C1C] aria-[current=page]:bg-[#8D2626] aria-[current=page]:text-white hover:bg-[#FBF6EE] hover:aria-[current=page]:bg-[#6E1C1C]"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <MarketplaceView key={`${handle}:${search}`} collection={handle} search={search} />
      {guides.length > 0 && (
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-4">
          <h2 className="text-xl font-bold text-[#6E1C1C] mb-2">Buyer guides</h2>
          <ul className="space-y-2">
            {guides.map((guide) => <li key={guide.handle}><Link href={guideUrl(guide.handle)} className="text-[#8D2626] underline">{guide.title}</Link></li>)}
          </ul>
        </section>
      )}
    </Storefront>
  );
}
