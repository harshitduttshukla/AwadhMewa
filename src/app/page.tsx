import { MarketplaceView } from "@/components/MarketplaceView";
import { BRAND_ASSETS } from "@/data/catalog";
import { storefrontMetadata } from "@/lib/seo";

export const metadata = storefrontMetadata({
  title: "Awadh Mewa",
  description: "Buy dry fruits online from Awadh Mewa. Browse almonds, cashews, pistachios, figs, dates and more and order through WhatsApp.",
  path: "/",
  image: BRAND_ASSETS.promoDryFruits,
});

export default function HomePage() {
  return <MarketplaceView initialCollection="dry-fruits" />;
}
