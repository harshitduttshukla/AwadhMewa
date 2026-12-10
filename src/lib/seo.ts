import type { Metadata } from "next";
import { BRAND_ASSETS, STORE_INFO } from "@/data/catalog";
import { productUrl } from "@/lib/product-urls";
import type { Product, ProductVariant } from "@/types/catalog";

export const SITE_ORIGIN = "https://awadhmewa.vercel.app";
export const BRAND_NAME = "Awadh Mewa";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}

interface PageMetadata {
  path: string;
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
}

export function pageMetadata({
  path, title, description, image = BRAND_ASSETS.promoDryFruits, noindex,
}: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BRAND_NAME,
      title,
      description,
      url,
      images: [absoluteUrl(image)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export interface Crumb {
  label: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ label, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: absoluteUrl(path),
    })),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: BRAND_NAME,
  alternateName: STORE_INFO.brandName,
  url: absoluteUrl("/"),
  logo: absoluteUrl(BRAND_ASSETS.logoSmall),
  telephone: STORE_INFO.phone,
};

export function productMetadata(product: Product) {
  return pageMetadata({
    path: productUrl(product.handle),
    title: `Buy ${product.handle === "mamro-small" ? "Mamra Badam Online (Regular)" : product.title} | ${BRAND_NAME}`,
    description: `${product.description} Packs: ${product.variants.map((variant) => variant.label).join(", ")}.`,
    image: product.images[0],
  });
}

export function productSchema(product: Product) {
  const path = productUrl(product.handle);
  const url = absoluteUrl(path);
  const brand = { "@type": "Brand", name: BRAND_NAME };
  const image = product.images.map(absoluteUrl);
  const multiplePacks = product.variants.length > 1;

  const variantSchema = (variant: ProductVariant) => {
    const offerUrl = multiplePacks ? absoluteUrl(productUrl(product.handle, variant.id)) : url;
    return {
      "@type": "Product",
      "@id": `${offerUrl}#product`,
      name: multiplePacks ? `${product.title} — ${variant.label}` : product.title,
      description: product.description,
      url: offerUrl,
      brand,
      image,
      sku: variant.sku,
      size: variant.label,
      weight: { "@type": "QuantitativeValue", value: variant.grams, unitCode: "GRM" },
      offers: {
        "@type": "Offer",
        url: offerUrl,
        priceCurrency: "INR",
        price: variant.price,
        availability: `https://schema.org/${variant.inStock ? "InStock" : "OutOfStock"}`,
      },
    };
  };

  if (!multiplePacks) return { "@context": "https://schema.org", ...variantSchema(product.variants[0]) };

  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    "@id": `${url}#group`,
    url,
    name: product.title,
    description: product.description,
    brand,
    image,
    productGroupID: product.id,
    variesBy: ["https://schema.org/size"],
    hasVariant: product.variants.map(variantSchema),
  };
}
