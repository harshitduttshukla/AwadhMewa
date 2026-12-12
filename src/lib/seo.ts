import type { Metadata } from "next";
import type { Collection, Product } from "@/types/catalog";
import { STORE_INFO } from "@/data/catalog";

export const SITE_ORIGIN = "https://awadhmewa.vrumo.in";
export const CATALOG_LAST_MODIFIED = "2026-12-12";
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
  includeBrandInTitle?: boolean;
}

export function storefrontMetadata({
  title,
  description,
  path,
  image,
  noindex,
  includeBrandInTitle = true,
}: MetadataDetails): Metadata {
  const pageTitle =
    !includeBrandInTitle || title === SITE_NAME || title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;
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
      images: [{ url: imageUrl, alt: pageTitle }],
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
    title: "Buy Dry Fruits Online in India | Awadh Mewa",
    description:
      "Shop California & Mamra almonds, Goan cashews, Iranian pista, Kashmiri walnuts, figs, dates & saffron at Awadh Mewa in 250g, 500g & 1kg packs.",
  },
  "cashew-nuts-kaju": {
    title: "Buy Cashew Nuts (Kaju) Online in India | Awadh Mewa",
    description:
      "Shop Goan & Konkan W180, W240 & W320 whole kaju, split fadcha, tukda and roasted salted, black pepper, pudina & peri peri cashews in 250g–1kg packs.",
  },
  "almonds-badam": {
    title: "Buy Almonds (Badam) Online in India | Awadh Mewa",
    description:
      "Order California Nonpareil, unpolished Iranian & Kashmiri Mamra badam, roasted salted almonds & sliced badam flakes in 250g, 500g & 1kg pouches.",
  },
  pista: {
    title: "Buy Salted & Pishori Pista Online | Awadh Mewa",
    description:
      "Shop naturally opened roasted salted Iranian Akbari pistachios and aromatic Pishori pistachio kernels in 250g, 500g & 1kg airtight packs.",
  },
  "green-pista": {
    title: "Buy Green Pista Kernels & Flakes Online | Awadh Mewa",
    description:
      "Buy unshelled emerald green Iranian pistachio kernels and uniform pista slivers for barfi, kheer, kulfi & mithai in 250g, 500g & 1kg packs.",
  },
  "raisins-kismis": {
    title: "Buy Indian & Afghan Kishmish Online | Awadh Mewa",
    description:
      "Compare golden sun-dried Sangli kishmish and soft green Afghan raisins in 250g, 500g & 1kg airtight pouches for sweets, kheer & daily snacking.",
  },
  "black-grapes": {
    title: "Buy Black Raisins & Munnaka Abjosh Online | Awadh Mewa",
    description:
      "Order jumbo seedless black raisins, traditional seeded kali kishmish & meaty Afghan Munnaka Abjosh in 250g, 500g & 1kg resealable packs.",
  },
  "walnuts-akhrot": {
    title: "Buy Walnuts (Akhrot) Online in India | Awadh Mewa",
    description:
      "Shop snow-white Kashmiri walnut halves, crisp akhrot tukda kernels and thin-shelled Kagzi whole walnuts in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "dry-figs-anjeer": {
    title: "Buy Dry Figs (Anjeer) Online in India | Awadh Mewa",
    description:
      "Explore naturally sun-dried Afghani & Turkish anjeer in regular, premium and jumbo grades sealed fresh in 250g, 500g & 1kg resealable pouches.",
  },
  "apricot-zardalu": {
    title: "Buy Turkish Apricots & Jardalu Online | Awadh Mewa",
    description:
      "Order soft sun-dried pitted whole Turkish apricots and tangy-sweet Ladakh & Hunza jardalu in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "black-dates": {
    title: "Buy Kimia, Ajwa & Mabroom Black Dates | Awadh Mewa",
    description:
      "Shop soft Iranian Kimia dates, Medina Ajwa khajur, Saudi Mabroom & seedless Oman dates packed fresh in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "red-khajur-dates": {
    title: "Buy Red Khajur (Seedless Dates) Online | Awadh Mewa",
    description:
      "Buy chewy caramel-sweet pitted red khajur dates from Saudi & UAE in hygienically packed 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "dry-dates-kharik": {
    title: "Buy Yellow Kharik (Dry Dates) Online | Awadh Mewa",
    description:
      "Shop sun-dried yellow Kharik (whole chhuhara & seedless kharik pieces) from Rajasthan & Gujarat for winter milk & pooja in 250g, 500g & 1kg packs.",
  },
  "saffron-kesar": {
    title: "Buy Kashmiri Mongra Kesar (Saffron) | Awadh Mewa",
    description:
      "Order pure A++ Pampore Kashmiri Mongra saffron threads in airtight 1g, 2g & 5g packs for prasad, kheer, biryani & sweets at Awadh Mewa.",
  },
  "cardamom-elaichi": {
    title: "Buy Bold 8mm Green Cardamom (Elaichi) | Awadh Mewa",
    description:
      "Buy aromatic bold 8mm Idukki green cardamom pods from Kerala in 250g, 500g & 1kg aroma-lock pouches for chai, mithai & cooking.",
  },
  charoli: {
    title: "Buy Charoli (Chironji) Online in India | Awadh Mewa",
    description:
      "Shop clean Madhya Pradesh charoli (chironji) seeds sorted for Panchmeva, shrikhand, kheer & festive barfi in 250g, 500g & 1kg packs.",
  },
  "dryfruit-mix": {
    title: "Buy Mixed Dry Fruits & Panchratna Online | Awadh Mewa",
    description:
      "Order Awadh Mewa signature dry fruit mix, Panchmeva-style assortments, masala Panchratna mix & roasted salted mix nuts in 250g, 500g & 1kg packs.",
  },
  "dried-fruits": {
    title: "Buy Dried Cranberries & Blueberries Online | Awadh Mewa",
    description:
      "Buy tangy-sweet whole dried cranberries and juicy USA dried blueberries in 250g, 500g & 1kg airtight packs for trail mixes, oats & baking.",
  },
};

export function collectionMetadata(collection: Collection, noindex: boolean) {
  const details = COLLECTION_DETAILS[collection.handle] ?? {
    title: `${collection.title} | Awadh Mewa`,
    description: `${collection.description} Explore 250g, 500g and 1kg packs at Awadh Mewa.`,
  };
  return storefrontMetadata({
    ...details,
    path: collectionCanonicalPath(collection.handle),
    image: collection.image,
    noindex,
    includeBrandInTitle: false,
  });
}

const PRODUCT_DETAILS: Record<string, PageDetails> = {
  "cashew-whole-small": {
    title: "Buy W320 Kaju (Cashew Regular) Online | Awadh Mewa",
    description:
      "Order whole W320-grade Goa & Konkan cashews (kaju regular) in 250g, 500g & 1kg pouches for everyday snacking, sweets and gravies.",
  },
  "cashew-whole-medium": {
    title: "Buy W240 Kaju (Cashew Medium) Online | Awadh Mewa",
    description:
      "Shop hand-sorted W240 medium whole Goa & Konkan cashew kernels with creamy crunch in 250g, 500g & 1kg resealable packs at Awadh Mewa.",
  },
  "cashew-whole-large": {
    title: "Buy W180 Jumbo Kaju (Cashew Large) | Awadh Mewa",
    description:
      "Buy bold W180 jumbo Mangalore & Goa whole cashews for festive gifting, rich gravies and special occasions in 250g, 500g & 1kg packs.",
  },
  "cashew-whole-premium": {
    title: "Buy Export Grade Whole Cashews (Kaju) | Awadh Mewa",
    description:
      "Shop Mangalore export-grade whole cashew kernels prized for ivory finish and buttery crunch in 250g, 500g & 1kg pouches.",
  },
  "cashew-split": {
    title: "Buy Kaju Fadcha (Split Cashews) Online | Awadh Mewa",
    description:
      "Order clean Konkan two-piece split cashews (kaju fadcha) for kaju katli, halwa, kheer & pulao in 250g, 500g & 1kg airtight packs.",
  },
  "cashew-broken": {
    title: "Buy Kaju Tukda (Broken Cashews) Online | Awadh Mewa",
    description:
      "Shop Konkan broken cashew pieces (kaju tukda) ideal for curry pastes, smoothies and homemade mithai in 250g, 500g & 1kg value packs.",
  },
  "cashew-roasted-salted": {
    title: "Buy Roasted Salted Kaju (Cashews) Online | Awadh Mewa",
    description:
      "Buy slow-roasted whole cashews lightly seasoned with fine salt for crisp evening munching in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "black-pepper-kaju": {
    title: "Buy Black Pepper Roasted Kaju Online | Awadh Mewa",
    description:
      "Order crunchy slow-roasted whole cashews coated in cracked Malabar black pepper for spicy snacking in 250g, 500g & 1kg packs.",
  },
  "pudina-kaju": {
    title: "Buy Pudina (Mint) Roasted Kaju Online | Awadh Mewa",
    description:
      "Shop crisp roasted cashews tossed in refreshing pudina mint and mild spices in 250g, 500g & 1kg airtight freshness packs.",
  },
  "peri-peri-kaju": {
    title: "Buy Peri Peri Roasted Kaju Online | Awadh Mewa",
    description:
      "Buy smoky, tangy peri-peri spiced roasted whole cashews crafted for bold tea-time & party snacking in 250g, 500g & 1kg packs.",
  },
  "cashew-chilta": {
    title: "Buy Chilta Kaju (Skin-On Roasted Cashew) | Awadh Mewa",
    description:
      "Shop traditional Goan skin-on roasted cashews (chilta kaju) with crisp natural outer skin in 250g, 500g & 1kg airtight pouches.",
  },
  "badam-regular": {
    title: "Buy California Badam (Regular Almonds) | Awadh Mewa",
    description:
      "Order whole California almonds for overnight soaking, smoothies and everyday family use in 250g, 500g & 1kg airtight pouches.",
  },
  "badam-mini-spl": {
    title: "Buy Mini Special California Badam Online | Awadh Mewa",
    description:
      "Shop sweet, crunchy bite-sized California special-grade almonds packed fresh in 250g, 500g & 1kg resealable pouches.",
  },
  "badam-special": {
    title: "Buy Nonpareil Special Badam Online | Awadh Mewa",
    description:
      "Buy bold California Nonpareil select almonds with delicate thin skins and sweet nutty taste in 250g, 500g & 1kg packs.",
  },
  "badam-salted": {
    title: "Buy Roasted Salted Badam (Almonds) | Awadh Mewa",
    description:
      "Order oven-roasted crunchy almonds lightly tossed with rock salt for clean snacking in 250g, 500g & 1kg freshness packs.",
  },
  "mamro-medium": {
    title: "Buy Mamra Badam Medium Online | Awadh Mewa",
    description:
      "Shop authentic concave Iranian & Kashmiri Mamra almonds, unpolished and naturally oil-rich, in 250g, 500g & 1kg airtight packs.",
  },
  "mamro-small": {
    title: "Buy Mamra Badam Regular Online | Awadh Mewa",
    description:
      "Compare 250g, 500g & 1kg prices for pure unpolished Iranian Mamra badam suited for morning soaking at Awadh Mewa.",
  },
  "mamra-badam-big-copy": {
    title: "Buy Premium Jumbo Mamra Badam Pack | Awadh Mewa",
    description:
      "Order handpicked jumbo Mamra almonds from Iran & Kashmir sealed airtight in 250g, 500g & 1kg sizes for gifting and daily soaking.",
  },
  "almonds-sliced": {
    title: "Buy Sliced Almonds (Badam Flakes) Online | Awadh Mewa",
    description:
      "Shop uniform blanched California almond flakes ready for kheer, rasmalai, barfi & baking in 250g, 500g & 1kg packs.",
  },
  "salted-pista-medium": {
    title: "Buy Salted Pista Medium (In-Shell) Online | Awadh Mewa",
    description:
      "Order naturally split Iranian roasted salted pistachios in crisp shells in 250g, 500g & 1kg resealable packs at Awadh Mewa.",
  },
  "salted-pista-premium": {
    title: "Buy Premium Iranian Akbari Salted Pista | Awadh Mewa",
    description:
      "Shop large-kernel Iranian Akbari roasted pistachios with balanced saltiness in 250g, 500g & 1kg packs for festive hosting.",
  },
  "green-pista": {
    title: "Buy Unshelled Green Pista Kernels Online | Awadh Mewa",
    description:
      "Buy emerald green shelled Iranian pistachio kernels for barfi, kulfi, baklava & desserts in 250g, 500g & 1kg freshness pouches.",
  },
  "green-pista-big": {
    title: "Buy Jumbo Green Pista Kernels Online | Awadh Mewa",
    description:
      "Shop extra-large unsalted green Iranian pistachio kernels for mithai making and luxury sweets in 250g, 500g & 1kg packs.",
  },
  "pishori-pista": {
    title: "Buy Pishori Pista Kernels Online | Awadh Mewa",
    description:
      "Order sweet aromatic Pishori pistachio kernels from Peshawar & Iran prized for thandai, shrikhand & mithai in 250g–1kg packs.",
  },
  "pistachio-pista-slice": {
    title: "Buy Pista Slices (Pistachio Flakes) | Awadh Mewa",
    description:
      "Shop thinly sliced emerald green Iranian pistachio slivers for garnishing sweets, kheer & ice cream in 250g, 500g & 1kg packs.",
  },
  "raisins-indian": {
    title: "Buy Golden Indian Kishmish (Raisins) | Awadh Mewa",
    description:
      "Order sun-dried Sangli golden-green Indian kishmish in 250g, 500g & 1kg pouches for kheer, prasad & everyday sweet snacking.",
  },
  "raisins-indian-premium": {
    title: "Buy Premium Long Sangli Kishmish Online | Awadh Mewa",
    description:
      "Shop plump, extra-long golden Sangli raisins with natural sweetness and no added sugar in 250g, 500g & 1kg packs.",
  },
  "raisins-afghan": {
    title: "Buy Afghan Green Kishmish Online | Awadh Mewa",
    description:
      "Buy soft, honey-sweet green Afghan raisins prized for biryani, pulao, Panchmeva & snacking in 250g, 500g & 1kg pouches.",
  },
  "black-grapes-seedless-jumbo": {
    title: "Buy Seedless Jumbo Black Kishmish Online | Awadh Mewa",
    description:
      "Order large seedless Nashik & Afghan black raisins with rich sweet flavour in 250g, 500g & 1kg airtight packs at Awadh Mewa.",
  },
  "black-grapes-with-seed": {
    title: "Buy Seeded Black Kishmish (Afghan) Online | Awadh Mewa",
    description:
      "Shop traditional seeded Afghan black raisins sorted for soaking and household recipes in 250g, 500g & 1kg packs.",
  },
  "munnaka-abjosh": {
    title: "Buy Afghan Munnaka (Abjosh) Online | Awadh Mewa",
    description:
      "Buy large, meaty Afghan Munnaka Abjosh dried grapes for simmering in milk and traditional recipes in 250g, 500g & 1kg pouches.",
  },
  "walnut-half-white": {
    title: "Buy Snow White Akhrot Halves (Walnut) | Awadh Mewa",
    description:
      "Order extra-light snow-white Kashmir & Chile whole walnut halves in 250g, 500g & 1kg airtight jars at Awadh Mewa.",
  },
  "walnut-half": {
    title: "Buy Kashmiri Akhrot Half Kernels Online | Awadh Mewa",
    description:
      "Shop freshly shelled crisp Kashmiri whole walnut halves with rich earthy taste in 250g, 500g & 1kg resealable pouches.",
  },
  "walnut-broken": {
    title: "Buy Akhrot Tukda (Broken Walnuts) Online | Awadh Mewa",
    description:
      "Buy clean broken Kashmiri walnut kernels suited for brownies, granola, smoothies & baking in 250g, 500g & 1kg packs.",
  },
  "walnuts-whole-1": {
    title: "Buy Kagzi Akhrot (In-Shell Walnuts) Online | Awadh Mewa",
    description:
      "Order thin-shelled whole Kashmiri Kagzi walnuts easy to crack by hand in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "fig-regular": {
    title: "Buy Dried Figs (Anjeer Regular) Online | Awadh Mewa",
    description:
      "Shop sun-dried golden-brown Afghani & Turkish anjeer rings with tender crunch in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "fig-premium": {
    title: "Buy Afghani Anjeer Premium Online | Awadh Mewa",
    description:
      "Buy large soft-centred Afghani sun-dried figs with caramel sweetness in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "fig-anjir-premium-copy": {
    title: "Buy Jumbo Crown Turkish Anjeer Online | Awadh Mewa",
    description:
      "Order honeyed jumbo Turkish dried figs selected for festive gifting hampers and daily soaking in 250g, 500g & 1kg packs.",
  },
  "turkish-apricot": {
    title: "Buy Whole Dried Turkish Apricots Online | Awadh Mewa",
    description:
      "Shop plump sun-dried pitted Turkish apricots with sweet-tart velvety bite in 250g, 500g & 1kg resealable packs at Awadh Mewa.",
  },
  "apricots-premium": {
    title: "Buy Ladakh Jardalu (Dried Apricots) | Awadh Mewa",
    description:
      "Buy traditional whole Ladakh & Hunza Jardalu dry apricots for snacking and festive recipes in 250g, 500g & 1kg packs.",
  },
  "black-dates": {
    title: "Buy Iranian Kimia Black Dates Online | Awadh Mewa",
    description:
      "Order soft melt-in-mouth Iranian Kimia khajur dates with caramel sweetness in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "dates-seedless": {
    title: "Buy Seedless Soft Dates (Oman) Online | Awadh Mewa",
    description:
      "Shop pitted soft Oman dates ready for smoothies, date laddus & everyday snacking in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "red-dates-seedless": {
    title: "Buy Seedless Red Khajur Dates Online | Awadh Mewa",
    description:
      "Buy chewy caramel-sweet pitted red dates from Saudi & UAE in 250g, 500g & 1kg hygienically sealed packs at Awadh Mewa.",
  },
  "ajwa-dates": {
    title: "Buy Authentic Medina Ajwa Khajur Online | Awadh Mewa",
    description:
      "Order soft dark Ajwa dates from Medina prized for delicate caramel-prune sweetness in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "mabroom-dates": {
    title: "Buy Saudi Mabroom Khajur (Dates) Online | Awadh Mewa",
    description:
      "Shop slender firm-chewy Saudi Mabroom dates with mild natural sweetness in 250g, 500g & 1kg hygienic packs at Awadh Mewa.",
  },
  kharik: {
    title: "Buy Yellow Kharik (Whole Dry Dates) Online | Awadh Mewa",
    description:
      "Order traditional sun-dried yellow Kharik (chhuhara) from Rajasthan & Gujarat in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "kharik-pieces-seedless": {
    title: "Buy Seedless Kharik Pieces Online | Awadh Mewa",
    description:
      "Shop pitted yellow dry date pieces ready to simmer in warm milk or grind into chhuhara powder in 250g, 500g & 1kg packs.",
  },
  "saffron-kesar-kashmiri": {
    title: "Buy Kashmiri Mongra Kesar (Saffron) Online | Awadh Mewa",
    description:
      "Order pure Pampore Kashmiri Mongra saffron threads in 1g, 2g & 5g airtight packs for prasad, kheer & biryani at Awadh Mewa.",
  },
  "cardamom-elaichi": {
    title: "Buy 8mm Bold Green Cardamom (Elaichi) | Awadh Mewa",
    description:
      "Shop fragrant 8mm Idukki green cardamom pods from Kerala in 250g, 500g & 1kg aroma-lock pouches at Awadh Mewa.",
  },
  charoli: {
    title: "Buy Charoli (Chironji Seeds) Online | Awadh Mewa",
    description:
      "Order clean Madhya Pradesh charoli seeds for kheer, shrikhand, Panchmeva & sweets in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  hazelnuts: {
    title: "Buy Roasted Whole Turkish Hazelnuts Online | Awadh Mewa",
    description:
      "Shop crisp whole roasted Turkish hazelnuts for spreads, praline & baking in 250g, 500g & 1kg airtight packs at Awadh Mewa.",
  },
  "pecan-nuts": {
    title: "Buy Pecan Nut Halves Online in India | Awadh Mewa",
    description:
      "Buy buttery sweet whole USA pecan halves for tarts, salads and snacking in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "macadamia-nuts": {
    title: "Buy Whole Macadamia Nuts Online | Awadh Mewa",
    description:
      "Order creamy whole Australian macadamia kernels for luxury cookies & gifting in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "chilgoza-pine-nuts": {
    title: "Buy Roasted Chilgoza Pine Nuts Online | Awadh Mewa",
    description:
      "Shop rare Himalayan & Afghan Chilgoza pine nuts with delicate buttery crunch in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "dry-fruits-mix-premium": {
    title: "Buy Premium Mixed Dry Fruits (Panchmeva) | Awadh Mewa",
    description:
      "Order Awadh Mewa signature mix of almonds, W240 cashews, kishmish, green pista & black grapes in 250g, 500g & 1kg pouches.",
  },
  "panchratna-mix-dryfruits": {
    title: "Buy Panchratna Masala Mix Nuts Online | Awadh Mewa",
    description:
      "Shop crunchy five-nut spiced Panchratna dry fruit medley tossed in aromatic Indian spices in 250g, 500g & 1kg pouches.",
  },
  "premium-roasted-salted-mix-nuts": {
    title: "Buy Roasted Salted Mix Dry Fruits Online | Awadh Mewa",
    description:
      "Buy dry-roasted lightly salted mix of almonds, cashews, pistachios & walnuts in 250g, 500g & 1kg pouches at Awadh Mewa.",
  },
  "dried-cranberries": {
    title: "Buy Whole Dried Cranberries Online | Awadh Mewa",
    description:
      "Order tangy-sweet ruby whole USA dried cranberries for salads, granola & baking in 250g, 500g & 1kg packs at Awadh Mewa.",
  },
  "dried-blueberry": {
    title: "Buy Whole Dried Blueberries Online | Awadh Mewa",
    description:
      "Shop juicy whole USA dried blueberries in airtight 250g, 500g & 1kg pouches for breakfast bowls & baking at Awadh Mewa.",
  },
};

export function productDetails(product: Product): PageDetails {
  const mapped = PRODUCT_DETAILS[product.handle];
  if (mapped) return mapped;
  const packWeights = product.variants.map(({ grams }) =>
    grams >= 1000 ? `${grams / 1000} kg` : `${grams} g`
  );
  const packs = new Intl.ListFormat("en-IN").format(packWeights);
  return {
    title: `Buy ${product.title} Online | Awadh Mewa`,
    description: `${product.description} Available in ${packs} packs at Awadh Mewa.`,
  };
}

export function productMetadata(product: Product) {
  const details = productDetails(product);
  return storefrontMetadata({
    ...details,
    path: productPath(product.handle),
    image: product.images[0],
    includeBrandInTitle: false,
  });
}

export function productAltText(product: Product): string {
  const weights = product.variants.map((v) => v.label).join(", ");
  const originPart = product.origin ? `${product.origin} ` : "";
  return `${product.title} — ${originPart}${product.category} (${weights}) by Awadh Mewa`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: SITE_NAME,
    alternateName: "AwadhMewa",
    url: SITE_ORIGIN,
    logo: absoluteUrl("/images/brand/logo-small.png"),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: STORE_INFO.phone,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "AwadhMewa",
    url: SITE_ORIGIN,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_ORIGIN}/collections/dry-fruits?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function collectionSchema(collection: Collection, products: Product[]) {
  const url = absoluteUrl(collectionCanonicalPath(collection.handle));
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: COLLECTION_DETAILS[collection.handle]?.title ?? collection.title,
    description:
      COLLECTION_DETAILS[collection.handle]?.description ?? collection.description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(productPath(product.handle)),
        name: product.title,
      })),
    },
  };
}

export function productSchema(product: Product) {
  const url = absoluteUrl(productPath(product.handle));
  const images = product.images.map(absoluteUrl);
  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.title,
    description: product.description,
    productGroupID: product.id,
    url,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    image: images,
    variesBy: ["https://schema.org/size"],
    hasVariant: product.variants.map((variant) => ({
      "@type": "Product",
      sku: variant.sku,
      name: `${product.title} (${variant.label})`,
      description: product.description,
      size: variant.label,
      image: images,
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "INR",
        price: variant.price,
        availability: variant.inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        itemCondition: "https://schema.org/NewCondition",
      },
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
