import { MarketplaceView } from "@/components/MarketplaceView";
import { COLLECTIONS } from "@/data/catalog";
import type { Metadata } from "next";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ q?: string }>;
}

export async function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ handle: col.handle }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const col = COLLECTIONS.find((c) => c.handle === handle);
  const title = col
    ? `${col.title} | AwadhMewa Dry Fruits Marketplace`
    : "Dry Fruits Collection | AwadhMewa";
  return {
    title,
    description: col?.description ?? "Shop shuddh dry fruits & Panchmeva at AwadhMewa.",
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  const { handle } = await params;
  const { q } = await searchParams;
  return (
    <MarketplaceView
      initialCollection={handle || "dry-fruits"}
      initialSearch={q ?? ""}
    />
  );
}
