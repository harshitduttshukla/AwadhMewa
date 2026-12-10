import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Storefront } from "@/components/Storefront";
import { STORE_INFO } from "@/data/catalog";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const title = "Ordering & Delivery";
const path = "/ordering";
const crumbs = [{ label: "Home", path: "/" }, { label: title, path }];

export const metadata = pageMetadata({
  path,
  title: `${title} | Awadh Mewa`,
  description: "How to order Awadh Mewa products on WhatsApp and check delivery, payment and returns before placing an order.",
});

export default function OrderingPage() {
  return (
    <Storefront>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6 text-[#4a443c]">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#6E1C1C]">{title}</h1>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#1C1C1C]">How to order</h2>
          <p>Choose your packs from the <Link href="/collections/dry-fruits" className="underline">catalogue</Link>. You can enquire about a single product from its page or send your cart to Awadh Mewa on WhatsApp. The product and cart buttons open a draft message for you to send.</p>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#1C1C1C]">Delivery and payment</h2>
          <p>Share your delivery PIN code on WhatsApp. Before you agree to the order, ask whether your PIN code is serviceable, what delivery costs, when the packs can be dispatched, and which payment methods are available. Ask about cash on delivery and any free-delivery offer for your PIN code.</p>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#1C1C1C]">Returns and order support</h2>
          <p>Ask for the return, replacement and refund terms before placing your order. For help with an existing order, contact the same WhatsApp number and share your order details.</p>
        </div>
        <a href={STORE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-[#8D2626] px-5 py-3 font-semibold text-white">Ask on WhatsApp</a>
      </div>
    </Storefront>
  );
}
