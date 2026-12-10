import type { Metadata } from "next";
import type { Collection, Product } from "@/types/catalog";

export const SITE_ORIGIN = "https://awadhmewa.vercel.app";
const SITE_NAME = "Awadh Mewa";
const ALL_DRY_FRUITS = "dry-fruits";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}

export function collectionPath(handle: string) {
  return `/collections/${handle}`;
}

export function productPath(handle: string) {
  return `/products/${handle}`;
}

export function collectionCanonicalPath(handle: string) {
  return handle === ALL_DRY_FRUITS ? "/" : collectionPath(handle);
}

interface PageDetails {
  title: string;
  description: string;
}

interface MetadataDetails extends PageDetails {
  path: string;
  image: string;
  noindex?: boolean;
}

export function storefrontMetadata({ title, description, path, image, noindex }: MetadataDetails): Metadata {
  const pageTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      title: pageTitle,
      description,
      url,
      images: [imageUrl],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [imageUrl],
    },
  };
}

const COLLECTION_DETAILS: Record<string, PageDetails> = {
  "dry-fruits": {
    title: "Buy Dry Fruits Online",
    description: "Browse the full Awadh Mewa dry fruit catalogue. Compare almonds, cashews, pistachios, walnuts, figs and dates by pack weight and price.",
  },
  "cashew-nuts-kaju": {
    title: "Buy Cashew Nuts Online",
    description: "Shop kaju online at Awadh Mewa. Compare whole cashews, split kaju fadcha, broken kaju tukda and roasted varieties by pack weight.",
  },
  "almonds-badam": {
    title: "Buy Almonds Online",
    description: "Browse badam online, including regular and medium Mamra, California almonds, roasted salted badam and sliced almonds.",
  },
  pista: {
    title: "Buy Pistachios Online",
    description: "Browse pista online at Awadh Mewa. Compare medium roasted salted pista, premium salted pista and Pishori pistachios.",
  },
  "dry-figs-anjeer": {
    title: "Buy Anjeer Online",
    description: "Browse dried figs online at Awadh Mewa. Compare regular, premium and jumbo anjeer by pack weight and price.",
  },
};

export function collectionMetadata(collection: Collection, noindex: boolean) {
  const details = COLLECTION_DETAILS[collection.handle] ?? {
    title: `${collection.title} Collection`,
    description: `Browse the ${collection.title} collection at Awadh Mewa. Compare available products, pack weights and prices before ordering on WhatsApp.`,
  };
  return storefrontMetadata({
    ...details,
    path: collectionCanonicalPath(collection.handle),
    image: collection.image,
    noindex,
  });
}

const PRODUCT_DETAILS: Record<string, PageDetails> = {
  "cashew-whole-large": {
    title: "W180 Jumbo Kaju (Whole Cashews)",
    description: "Buy W180 jumbo whole cashews from Awadh Mewa through WhatsApp.",
  },
  "mamro-small": {
    title: "Buy Mamra Badam Online (Regular Unpolished Almonds)",
    description: "Compare prices for regular unpolished Mamra badam at Awadh Mewa.",
  },
  "walnuts-whole-1": {
    title: "Buy Kagzi Akhrot Online (In-Shell Walnuts)",
    description: "Order whole, thin-shelled Kagzi akhrot through Awadh Mewa on WhatsApp.",
  },
  "pishori-pista": {
    title: "Buy Pishori Pista Online (Pistachio Kernels)",
    description: "Browse Pishori pistachio kernels and check prices at Awadh Mewa.",
  },
  "saffron-kesar-kashmiri": {
    title: "Buy Kashmiri Mongra Kesar (Saffron Threads)",
    description: "Browse saffron threads listed as Kashmiri Mongra kesar by Awadh Mewa.",
  },
};

function productDetails(product: Product): PageDetails {
  const details = PRODUCT_DETAILS[product.handle];
  const packWeights = product.variants.map(({ grams }) =>
    grams >= 1000 ? `${grams / 1000} kg` : `${grams} g`
  );
  const packs = new Intl.ListFormat("en-IN").format(packWeights);
  const description = details?.description ?? `Browse ${product.title} at Awadh Mewa and check pack prices before ordering on WhatsApp.`;
  return { title: details?.title ?? product.title, description: `${description} Pack sizes are ${packs}.` };
}

export function productMetadata(product: Product) {
  return storefrontMetadata({
    ...productDetails(product),
    path: productPath(product.handle),
    image: product.images[0],
  });
}

export function productSchema(product: Product) {
  const url = absoluteUrl(productPath(product.handle));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: productDetails(product).description,
    url,
    image: product.images.map(absoluteUrl),
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      name: variant.label,
      sku: variant.sku,
      url,
      priceCurrency: "INR",
      price: variant.price,
      availability: variant.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    })),
  };
}

interface Breadcrumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
