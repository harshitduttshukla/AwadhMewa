import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllCollections } from "@/lib/catalog-service";
import { collectionUrl, PRIORITY_COLLECTIONS } from "@/lib/collections";
import { PRODUCTS } from "@/data/catalog";
import { GUIDES, guideUrl } from "@/data/guides";
import { Storefront } from "@/components/Storefront";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Awadh Mewa | Dry Fruits, Nuts & Kesar",
  description: "Explore Awadh Mewa dry fruits, nuts, dates and kesar. Browse the catalogue, choose your pack and enquire about delivery on WhatsApp.",
});

const selection = ["cashew-whole-large", "mamro-small", "walnuts-whole-1", "pishori-pista"];

export default function HomePage() {
  const collections = getAllCollections().filter((collection) => PRIORITY_COLLECTIONS.includes(collection.handle));
  const featured = selection.flatMap((handle) => PRODUCTS.filter((product) => product.handle === handle));

  return (
    <Storefront>
      <JsonLd data={organizationSchema} />
      <section className="bg-[#FBF6EE] border-b border-[#EFE7DA]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 grid md:grid-cols-[1fr_0.85fr] items-center gap-5 md:gap-12 py-8 md:py-12">
          <div className="max-w-xl">
            <h1 className="text-[clamp(2.5rem,7vw,5.75rem)] font-extrabold leading-none tracking-tight text-[#6E1C1C]">Awadh Mewa</h1>
            <p className="mt-4 text-base sm:text-lg text-[#4a443c]">Dry fruits, nuts, dates and spices for your pantry, from jumbo kaju and Mamra badam to anjeer and Mongra kesar.</p>
            <Link href="/collections/dry-fruits" className="inline-flex items-center gap-2 mt-6 rounded-full px-5 py-3 bg-[#8D2626] font-bold text-sm text-white hover:bg-[#6E1C1C]">
              Shop all dry fruits <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="rounded-3xl overflow-hidden bg-white grid grid-cols-[1fr_1.15fr_1fr] items-center border border-[#EFE7DA]">
            {["almonds-badam", "cashew-nuts-kaju", "pista"].map((handle, index) => {
              const collection = collections.find((item) => item.handle === handle);
              return collection && (
                <Image
                  key={handle}
                  src={collection.image}
                  alt={collection.title}
                  width={300}
                  height={300}
                  sizes="(max-width: 767px) 32vw, (max-width: 1479px) 15vw, 230px"
                  priority={index === 1}
                  className="w-full aspect-square object-contain"
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-9 sm:pt-12">
        <h2 className="text-2xl font-bold text-[#6E1C1C] mb-4">Shop by collection</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2 sm:gap-3">
          {collections.map((collection) => (
            <li key={collection.handle}>
              <Link href={collectionUrl(collection.handle)} className="flex h-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 bg-[#FBF6EE] text-[#6E1C1C] text-sm font-semibold hover:bg-[#f4e5d3]">
                <span>{collection.title}</span><ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 py-9 sm:py-12">
        <h2 className="text-2xl font-bold text-[#6E1C1C] mb-4">Featured packs</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-[#FBF6EE] p-5 sm:p-7">
          <h2 className="text-xl font-bold text-[#6E1C1C] mb-2">About Awadh Mewa</h2>
          <p>Awadh Mewa brings together whole nuts, dried fruit and pantry ingredients. Compare named varieties and preparations, then choose a pack by weight.</p>
        </div>
        <div className="rounded-2xl bg-[#FBF6EE] p-5 sm:p-7">
          <h2 className="text-xl font-bold text-[#6E1C1C] mb-2">Ordering and delivery</h2>
          <p>Choose your packs and send your selection on WhatsApp. Share your PIN code to ask about delivery, charges, dispatch and payment before ordering.</p>
          <Link href="/ordering" className="inline-block mt-3 font-semibold text-[#8D2626] underline">How to order</Link>
        </div>
      </section>
      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-8">
        <h2 className="text-xl font-bold text-[#6E1C1C] mb-3">Buyer guides</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {GUIDES.map((guide) => <li key={guide.handle}><Link href={guideUrl(guide.handle)} className="text-[#8D2626] underline">{guide.title}</Link></li>)}
        </ul>
      </section>
    </Storefront>
  );
}
