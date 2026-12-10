"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { filterProducts, type ProductQueryParams } from "@/lib/catalog-service";
import { COLLECTION_SECTIONS, getCollectionProducts } from "@/lib/collections";

const TAG_FILTERS = [
  { key: "roasted", label: "Roasted & Salted" },
  { key: "mamra", label: "Mamra Badam" },
  { key: "seedless", label: "Seedless" },
  { key: "premium", label: "Premium / Jumbo" },
  { key: "gifting", label: "Festive Gifting" },
  { key: "exotic-nuts", label: "Exotic Nuts" },
  { key: "mix", label: "Dry Fruit Mixes" },
];

const PRICE_RANGES = [
  { key: "all", label: "All prices" },
  { key: "under-250", label: "Under Rs. 250", maxPrice: 249 },
  { key: "250-500", label: "Rs. 250 – Rs. 500", minPrice: 250, maxPrice: 500 },
  { key: "501-800", label: "Rs. 501 – Rs. 800", minPrice: 501, maxPrice: 800 },
  { key: "above-800", label: "Above Rs. 800", minPrice: 801 },
];

const selectClass = "w-full min-w-0 rounded-lg border border-[#d7cbbd] bg-white px-2 py-2 text-sm text-[#1C1C1C]";

export function MarketplaceView({ collection, search }: { collection: string; search: string }) {
  const [price, setPrice] = useState("all");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState<ProductQueryParams["sort"]>("featured");

  const products = useMemo(() => getCollectionProducts(collection), [collection]);
  const visible = useMemo(() => filterProducts(products, {
    ...PRICE_RANGES.find((range) => range.key === price),
    tag,
    sort,
    search,
  }), [products, price, tag, sort, search]);

  const sections = sort === "featured" ? COLLECTION_SECTIONS[collection] : undefined;
  const groups = sections
    ? sections.map(({ heading, select }) => ({ heading, products: visible.filter(select) }))
    : [{ heading: "", products: visible }];
  const reset = () => {
    setPrice("all");
    setTag("");
    setSort("featured");
  };

  return (
    <section id="catalog-grid" className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-5 scroll-mt-36" aria-label="Products">
      <div className="flex flex-wrap gap-3 sm:gap-4 items-end mb-4">
        <label className="flex-1 sm:flex-none min-w-[130px] text-xs font-semibold text-[#4a443c]">
          Smallest pack price
          <select className={selectClass} value={price} onChange={(event) => setPrice(event.target.value)}>
            {PRICE_RANGES.map((range) => <option value={range.key} key={range.key}>{range.label}</option>)}
          </select>
        </label>
        <label className="flex-1 sm:flex-none min-w-[115px] text-xs font-semibold text-[#4a443c]">
          Type
          <select className={selectClass} value={tag} onChange={(event) => setTag(event.target.value)}>
            <option value="">All types</option>
            {TAG_FILTERS.map((filter) => <option value={filter.key} key={filter.key}>{filter.label}</option>)}
          </select>
        </label>
        <label className="flex-1 sm:flex-none min-w-[125px] text-xs font-semibold text-[#4a443c]">
          Sort
          <select className={selectClass} value={sort} onChange={(event) => setSort(event.target.value as ProductQueryParams["sort"])}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="discount">Biggest savings</option>
          </select>
        </label>
        {(price !== "all" || tag || sort !== "featured") && (
          <button onClick={reset} type="button" className="px-1 py-2 text-sm font-semibold text-[#8D2626] underline">
            Reset filters
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-3 pb-4 text-sm text-[#675b51]">
        <p aria-live="polite">{visible.length} of {products.length} products{search && <> for &ldquo;{search}&rdquo;</>}</p>
        {search && <Link href={`/collections/${collection}`} className="font-semibold text-[#8D2626] underline">Clear search</Link>}
      </div>
      {visible.length === 0 && <p className="bg-[#FBF6EE] rounded-xl p-5">No products match these filters.</p>}
      {groups.filter((group) => group.products.length > 0).map((group) => (
        <div key={group.heading} className="mb-7">
          {group.heading && <h2 className="text-xl font-bold text-[#6E1C1C] mb-3">{group.heading}</h2>}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5">
            {group.products.map((product, index) => (
              <ProductCard key={product.id} product={product} eager={group === groups[0] && index < 2} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
