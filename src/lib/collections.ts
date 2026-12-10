import { PRODUCTS } from "@/data/catalog";
import type { Product } from "@/types/catalog";

export const PRIORITY_COLLECTIONS = [
  "cashew-nuts-kaju",
  "almonds-badam",
  "pista",
  "walnuts-akhrot",
  "raisins-kismis",
  "dry-figs-anjeer",
  "dates-khajur",
  "dryfruit-mix",
  "dried-fruits",
];

export const INDEXABLE_COLLECTIONS = [
  "dry-fruits",
  ...PRIORITY_COLLECTIONS,
  "green-pista",
  "apricot-zardalu",
];

const DATE_CATEGORIES = ["black-dates", "red-khajur-dates", "dry-dates-kharik"];

const PRODUCT_LINK_COLLECTIONS: Record<string, string> = {
  "saffron-kesar": "/products/saffron-kesar-kashmiri",
  "cardamom-elaichi": "/products/cardamom-elaichi",
  charoli: "/products/charoli",
};

const COLLECTION_TITLES: Record<string, string> = {
  "dry-fruits": "Buy Dry Fruits Online",
  "cashew-nuts-kaju": "Buy Cashew Nuts (Kaju) Online",
  "almonds-badam": "Buy Almonds (Badam) Online",
  pista: "Buy Pistachios (Pista) Online",
  "walnuts-akhrot": "Buy Walnuts (Akhrot) Online",
  "raisins-kismis": "Buy Kishmish (Raisins) Online",
  "dry-figs-anjeer": "Buy Anjeer (Dried Figs) Online",
  "dates-khajur": "Buy Dates (Khajur) Online",
  "dryfruit-mix": "Buy Mixed Dry Fruits Online",
  "dried-fruits": "Buy Dried Berries Online",
};

export const MAMRA_HANDLES = ["mamro-small", "mamro-medium", "mamra-badam-big-copy"];

export interface CollectionSection {
  heading: string;
  select: (product: Product) => boolean;
}

export const COLLECTION_SECTIONS: Record<string, CollectionSection[]> = {
  "almonds-badam": [
    { heading: "Mamra Badam", select: (p) => MAMRA_HANDLES.includes(p.handle) },
    { heading: "Other Almonds", select: (p) => !MAMRA_HANDLES.includes(p.handle) },
  ],
  "raisins-kismis": [
    { heading: "Indian, Golden and Afghan Kishmish", select: (p) => p.categoryHandle === "raisins-kismis" },
    { heading: "Black Kishmish and Munakka", select: (p) => p.categoryHandle === "black-grapes" },
  ],
  "dates-khajur": [
    { heading: "Kimia, Ajwa and Mabroom", select: (p) => ["black-dates", "ajwa-dates", "mabroom-dates"].includes(p.handle) },
    { heading: "Soft Seedless Dates", select: (p) => ["dates-seedless", "red-dates-seedless"].includes(p.handle) },
    { heading: "Dry Dates (Kharik)", select: (p) => p.categoryHandle === "dry-dates-kharik" },
  ],
};

export function getCollectionTitle(handle: string, fallback: string) {
  return COLLECTION_TITLES[handle] ?? fallback;
}

export function collectionUrl(handle: string) {
  return `/collections/${handle}`;
}

export function categoryUrl(handle: string) {
  return PRODUCT_LINK_COLLECTIONS[handle] ?? collectionUrl(handle);
}

export function isProductCategory(handle: string) {
  return Boolean(PRODUCT_LINK_COLLECTIONS[handle]);
}

export function isInCollection(product: Product, handle: string) {
  if (handle === "dry-fruits") return true;
  if (handle === "dates-khajur") return DATE_CATEGORIES.includes(product.categoryHandle);
  if (handle === "raisins-kismis") return ["raisins-kismis", "black-grapes"].includes(product.categoryHandle);
  return product.categoryHandle === handle;
}

export function mainCollectionFor(product: Product) {
  if (DATE_CATEGORIES.includes(product.categoryHandle)) return "dates-khajur";
  if (product.categoryHandle === "black-grapes") return "raisins-kismis";
  if (isProductCategory(product.categoryHandle)) return "dry-fruits";
  return product.categoryHandle;
}

export function getCollectionProducts(handle: string) {
  const products = PRODUCTS.filter((product) => isInCollection(product, handle));
  if (handle === "almonds-badam") {
    const mamra = MAMRA_HANDLES.flatMap((id) => products.filter((product) => product.handle === id));
    return [...mamra, ...products.filter((product) => !MAMRA_HANDLES.includes(product.handle))];
  }
  return products;
}
