import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND_NAME } from "@/lib/seo";
import { BrandLogo } from "@/components/BrandLogo";
import { STORE_INFO } from "@/data/catalog";

const collections = [
  ["All Dry Fruits", "dry-fruits"],
  ["Almonds (Badam)", "almonds-badam"],
  ["Cashew Nuts (Kaju)", "cashew-nuts-kaju"],
  ["Pistachios (Pista)", "pista"],
  ["Dried Figs (Anjeer)", "dry-figs-anjeer"],
  ["Dates (Khajur)", "dates-khajur"],
];

export function Footer() {
  return (
    <footer id="footer" className="bg-[#581212] text-white/90 pt-10 pb-7 mt-12 border-t-4 border-[#FECC09]">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr] gap-7 pb-8 border-b border-white/20">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="Awadh Mewa home"><BrandLogo /></Link>
            <p className="text-sm mt-3 text-white/85">Dry fruits, nuts, mixes and spices.</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#FECC09] mb-3">Collections</h2>
            <ul className="space-y-2 text-sm">
              {collections.map(([label, handle]) => (
                <li key={handle}><Link href={`/collections/${handle}`} className="hover:text-[#FECC09]">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#FECC09] mb-3">Customer service</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/ordering" className="hover:text-[#FECC09]">Ordering &amp; Delivery</Link></li>
              <li><a href={STORE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#FECC09]"><MessageCircle className="size-4" /> WhatsApp support</a></li>
              <li><a href={`tel:${STORE_INFO.phone}`} className="inline-flex items-center gap-2 hover:text-[#FECC09]"><Phone className="size-4" /> {STORE_INFO.phone}</a></li>
            </ul>
          </div>
        </div>
        <p className="pt-5 text-xs text-white/75">&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
