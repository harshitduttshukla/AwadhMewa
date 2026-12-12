import { MarketplaceView } from "@/components/MarketplaceView";
import { BRAND_ASSETS, COLLECTIONS, PRODUCTS } from "@/data/catalog";
import {
  collectionSchema,
  jsonLd,
  organizationSchema,
  storefrontMetadata,
  websiteSchema,
} from "@/lib/seo";

export const metadata = storefrontMetadata({
  title: "Buy Dry Fruits Online in India | Awadh Mewa",
  description:
    "Shop California & Mamra almonds, Goan cashews, Iranian pista, Kashmiri walnuts, figs, dates & saffron at Awadh Mewa in 250g, 500g & 1kg packs.",
  path: "/",
  image: BRAND_ASSETS.promoDryFruits,
  includeBrandInTitle: false,
});

export default function HomePage() {
  const allDryFruitsCol = COLLECTIONS[0];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(organizationSchema())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(websiteSchema())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          collectionSchema(allDryFruitsCol, PRODUCTS)
        )}
      />
      <MarketplaceView initialCollection="dry-fruits" isHomepage />
    </>
  );
}
