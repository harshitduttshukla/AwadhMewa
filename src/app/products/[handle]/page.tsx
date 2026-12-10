import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/catalog";
import { ProductDetailView } from "@/components/ProductDetailView";
import { getProductByHandle } from "@/lib/catalog-service";
import { breadcrumbSchema, collectionPath, jsonLd, productMetadata, productPath, productSchema } from "@/lib/seo";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();
  return productMetadata(product);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Dry Fruits", path: collectionPath("dry-fruits") },
    ...(product.categoryHandle !== "dry-fruits"
      ? [{ name: product.category, path: collectionPath(product.categoryHandle) }]
      : []),
    { name: product.title, path: productPath(handle) },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(productSchema(product))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />
      <ProductDetailView product={product} />
    </>
  );
}
