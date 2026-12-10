import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Storefront } from "@/components/Storefront";
import { ProductDetailView } from "@/components/ProductDetailView";
import { getCollectionByHandle, getProductByHandle } from "@/lib/catalog-service";
import { collectionUrl, mainCollectionFor } from "@/lib/collections";
import { productUrl } from "@/lib/product-urls";
import { breadcrumbSchema, productMetadata, productSchema } from "@/lib/seo";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ variant?: string | string[] }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();
  return productMetadata(product);
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const { variant } = await searchParams;
  const selectedVariant = product.variants.find((pack) => pack.id === variant) ?? product.variants[0];
  const collection = getCollectionByHandle(mainCollectionFor(product));
  const crumbs = [
    { label: "Home", path: "/" },
    { label: "All Dry Fruits", path: collectionUrl("dry-fruits") },
    ...(collection && collection.handle !== "dry-fruits"
      ? [{ label: collection.title, path: collectionUrl(collection.handle) }]
      : []),
    { label: product.title, path: productUrl(handle) },
  ];

  return (
    <Storefront activeCollection={collection?.handle}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={productSchema(product)} />
      <Breadcrumbs items={crumbs} />
      <ProductDetailView key={selectedVariant.id} product={product} initialVariantId={selectedVariant.id} />
    </Storefront>
  );
}
