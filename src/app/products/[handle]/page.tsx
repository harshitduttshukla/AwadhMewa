import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import { getProductByHandle } from "@/lib/catalog-service";
import { ProductDetailView } from "@/components/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) return { title: "Product Not Found | AwadhMewa" };
  return {
    title: `${product.title} | AwadhMewa`,
    description: product.description,
    openGraph: {
      title: `${product.title} — AwadhMewa`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  return <ProductDetailView product={product} />;
}
