"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid2X2,
  LayoutGrid,
  MessageCircle,
  Quote,
  RotateCcw,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  Truck,
  X,
} from "lucide-react";
import {
  BRAND_ASSETS,
  COLLECTIONS,
  PRODUCTS,
  STORE_INFO,
  TESTIMONIALS,
} from "@/data/catalog";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastNotification } from "@/components/ToastNotification";

interface MarketplaceViewProps {
  initialCollection?: string;
  initialSearch?: string;
  isHomepage?: boolean;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "discount";
type PriceRangeKey = "all" | "under-250" | "250-500" | "500-800" | "above-800";

const TAG_FILTERS = [
  { key: "roasted", label: "Roasted & Salted" },
  { key: "mamra", label: "Mamra Badam" },
  { key: "seedless", label: "Seedless" },
  { key: "premium", label: "Premium / Jumbo" },
  { key: "gifting", label: "Festive Gifting" },
  { key: "exotic-nuts", label: "Exotic Nuts" },
  { key: "mix", label: "Dry Fruit Mixes" },
];

const PRICE_RANGES: { key: PriceRangeKey; label: string; min?: number; max?: number }[] = [
  { key: "all", label: "All Prices" },
  { key: "under-250", label: "Under Rs. 250", max: 249 },
  { key: "250-500", label: "Rs. 250 – Rs. 500", min: 250, max: 500 },
  { key: "500-800", label: "Rs. 500 – Rs. 800", min: 501, max: 800 },
  { key: "above-800", label: "Above Rs. 800", min: 801 },
];

export function MarketplaceView({
  initialCollection = "dry-fruits",
  initialSearch = "",
  isHomepage = false,
}: MarketplaceViewProps) {
  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeKey>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const catCarouselRef = useRef<HTMLDivElement>(null);

  const activeColObj = useMemo(
    () => COLLECTIONS.find((c) => c.handle === selectedCollection) ?? COLLECTIONS[0],
    [selectedCollection]
  );

  const filteredProducts = useMemo(() => {
    const priceCfg = PRICE_RANGES.find((r) => r.key === selectedPriceRange);

    let list = PRODUCTS.filter((p) => {
      if (selectedCollection !== "dry-fruits" && p.categoryHandle !== selectedCollection) {
        return false;
      }
      if (selectedTag && !p.tags.includes(selectedTag)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${p.title} ${p.category} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      const p0 = p.variants[0]?.price ?? 0;
      if (priceCfg?.min !== undefined && p0 < priceCfg.min) return false;
      if (priceCfg?.max !== undefined && p0 > priceCfg.max) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0));
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else if (sortBy === "discount") {
      list = [...list].sort((a, b) => {
        const da = a.variants[0]?.compareAtPrice
          ? (a.variants[0].compareAtPrice - a.variants[0].price) / a.variants[0].compareAtPrice
          : 0;
        const db = b.variants[0]?.compareAtPrice
          ? (b.variants[0].compareAtPrice - b.variants[0].price) / b.variants[0].compareAtPrice
          : 0;
        return db - da;
      });
    }

    return list;
  }, [selectedCollection, selectedTag, searchQuery, selectedPriceRange, sortBy]);

  const hasActiveFilters =
    selectedCollection !== "dry-fruits" ||
    selectedPriceRange !== "all" ||
    selectedTag !== null ||
    searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    setSelectedCollection("dry-fruits");
    setSelectedPriceRange("all");
    setSelectedTag(null);
    setSearchQuery("");
    setSortBy("featured");
  };

  const scrollCategories = (dir: "left" | "right") => {
    if (!catCarouselRef.current) return;
    const step = catCarouselRef.current.clientWidth * 0.7;
    catCarouselRef.current.scrollBy({
      left: dir === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleShareMarketplace = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const msg = `Check out AwadhMewa Dry Fruits Marketplace — Shuddh Panchmeva, Almonds, Cashews, Pista, Walnuts & Anjeer from Ayodhya & Lucknow: ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const FilterPanelContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8D2626] pb-2.5 mb-3 border-b border-[#EFE7DA]">
          Dry Fruit Categories
        </h3>
        <ul className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
          {COLLECTIONS.map((col) => {
            const active = selectedCollection === col.handle;
            return (
              <li key={col.handle}>
                <Link
                  href={col.handle === "dry-fruits" ? "/" : `/collections/${col.handle}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedCollection(col.handle);
                    setMobileFiltersOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-colors ${
                    active
                      ? "bg-[#8D2626] text-white font-semibold"
                      : "text-[#1C1C1C] hover:bg-[#FBF6EE] hover:text-[#8D2626]"
                  }`}
                >
                  <span className="truncate">{col.title}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-[#FECC09] text-[#1C1C1C] font-bold"
                        : "bg-[#FBF6EE] text-[#857B70]"
                    }`}
                  >
                    {col.productCount}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8D2626] pb-2.5 mb-3 border-b border-[#EFE7DA]">
          Price (250g Pack)
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const active = selectedPriceRange === range.key;
            return (
              <button
                key={range.key}
                type="button"
                onClick={() => {
                  setSelectedPriceRange(range.key);
                  setMobileFiltersOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-colors ${
                  active
                    ? "bg-[#FFF6D6] text-[#6E1C1C] font-bold border border-[#FECC09]"
                    : "text-[#1C1C1C] hover:bg-[#FBF6EE]"
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    active ? "border-[#8D2626] bg-[#8D2626]" : "border-[#c9bca9]"
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                <span>{range.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Specialty Tags */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8D2626] pb-2.5 mb-3 border-b border-[#EFE7DA]">
          Specialty &amp; Preferences
        </h3>
        <div className="flex flex-wrap gap-2">
          {TAG_FILTERS.map((tag) => {
            const active = selectedTag === tag.key;
            return (
              <button
                key={tag.key}
                type="button"
                onClick={() => {
                  setSelectedTag(active ? null : tag.key);
                  setMobileFiltersOpen(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  active
                    ? "bg-[#8D2626] border-[#8D2626] text-white"
                    : "bg-white border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626]"
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 rounded-full border border-[#8D2626]/30 text-[#8D2626] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#8D2626] hover:text-white transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        activeCollection={selectedCollection}
        onSelectCollection={(h) => setSelectedCollection(h)}
        onSearchSubmit={(q) => setSearchQuery(q)}
      />

      <main className="flex-1">
        {/* Breadcrumb Bar */}
        <div className="bg-[#FBF6EE] border-b border-[#EFE7DA]">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 text-xs text-[#857B70]">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 truncate">
              <Link href="/" className="hover:text-[#8D2626] font-medium">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedCollection("dry-fruits");
                }}
                className="hover:text-[#8D2626] font-medium"
              >
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#8D2626] font-semibold truncate">
                {activeColObj.title}
              </span>
            </nav>

            <button
              type="button"
              onClick={handleShareMarketplace}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626] hover:text-[#8D2626] font-semibold shrink-0 transition"
            >
              <Share2 className="w-3 h-3 text-[#25D366]" />
              <span className="hidden sm:inline">Share on WhatsApp</span>
              <span className="sm:hidden">Share</span>
            </button>
          </div>
        </div>

        {/* Hero Collection Banner (Uncropped Full Artwork) */}
        <section className="bg-[#f5efe6] border-b border-[#EFE7DA]">
          <div className="max-w-[1480px] mx-auto">
            <a href="#catalog-grid" className="block">
              <img
                src={BRAND_ASSETS.heroBanner}
                alt="Awadh Mewa dry fruits and Panchmeva collection pouches — California almonds, Goan cashews, Iranian pista, figs, black dates and golden raisins"
                width={1344}
                height={756}
                fetchPriority="high"
                decoding="sync"
                className="hidden md:block w-full h-auto max-h-[540px] object-contain mx-auto"
              />
              <img
                src={BRAND_ASSETS.mobileHeroBanner}
                alt="Awadh Mewa dry fruits and Panchmeva collection pouches — almonds, cashews, pistachios, figs, dates and raisins"
                width={692}
                height={756}
                fetchPriority="high"
                decoding="sync"
                className="md:hidden w-full h-auto max-h-[380px] object-contain mx-auto"
              />
            </a>
          </div>
          <div className="bg-gradient-to-r from-[#6E1C1C] via-[#8D2626] to-[#6E1C1C] text-white">
            <div className="max-w-[1480px] mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FECC09] text-[#1C1C1C] text-[10px] font-extrabold uppercase tracking-[0.14em]">
                    <Sparkles className="w-3 h-3" />
                    Sacred Purity of Awadh
                  </span>
                  <span className="text-[11px] text-white/80 font-medium">
                    250g • 500g • 1kg Packs
                  </span>
                </div>
                <h1 className="text-xl sm:text-3xl font-extrabold leading-tight tracking-tight">
                  {isHomepage && selectedCollection === "dry-fruits"
                    ? "Buy Dry Fruits Online in India"
                    : activeColObj.title}
                </h1>
                <p className="text-xs sm:text-sm text-white/85 mt-0.5">
                  {activeColObj.description}
                </p>
              </div>
              <a
                href="#catalog-grid"
                className="inline-flex items-center self-start sm:self-center gap-2 px-5 py-2.5 rounded-full bg-[#FECC09] text-[#1C1C1C] text-xs sm:text-sm font-bold uppercase tracking-wider hover:brightness-95 transition shadow shrink-0"
              >
                <span>Explore {filteredProducts.length} Products</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Trust Highlights Bar */}
        <section className="bg-[#FBF6EE] border-b border-[#EFE7DA]">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#8D2626] text-[#FECC09] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1C1C]">
                  Pooja &amp; Vrat Pure
                </div>
                <div className="text-[11px] text-[#857B70]">
                  Ideal for Panchmeva &amp; Prasad
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#8D2626] text-[#FECC09] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1C1C]">
                  Hygienically Packed
                </div>
                <div className="text-[11px] text-[#857B70]">
                  Resealable aroma-lock pouches
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#8D2626] text-[#FECC09] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1C1C]">
                  Free UP &amp; Bihar Delivery
                </div>
                <div className="text-[11px] text-[#857B70]">
                  On orders above Rs. 1,500
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#8D2626] text-[#FECC09] flex items-center justify-center shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1C1C]">
                  Awadh Heritage Trust
                </div>
                <div className="text-[11px] text-[#857B70]">
                  Ayodhya Dham &amp; Lucknow Chowk
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop By Category Carousel (mirrors #collection-list-1582790730117 .sfc) */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-9 pb-4">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-[#b08a00] mb-1">
                Browse Dry Fruits
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
                Shop By Category
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => scrollCategories("left")}
                className="w-10 h-10 rounded-full bg-white border border-[#e6e1d8] text-[#8D2626] shadow-xs flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => scrollCategories("right")}
                className="w-10 h-10 rounded-full bg-white border border-[#e6e1d8] text-[#8D2626] shadow-xs flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={catCarouselRef}
            className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3"
          >
            {COLLECTIONS.map((col) => {
              const active = selectedCollection === col.handle;
              return (
                <Link
                  key={col.handle}
                  href={col.handle === "dry-fruits" ? "/" : `/collections/${col.handle}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedCollection(col.handle);
                    const el = document.getElementById("catalog-grid");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`group shrink-0 w-[142px] sm:w-[195px] lg:w-[215px] flex flex-col bg-white rounded-2xl overflow-hidden border transition-all duration-300 text-center ${
                    active
                      ? "border-[#8D2626] shadow-[0_16px_30px_-18px_rgba(141,38,38,0.55)] -translate-y-1"
                      : "border-[#ece6dc] hover:-translate-y-1.5 hover:border-[#8D2626]/30 hover:shadow-[0_20px_34px_-20px_rgba(60,12,12,0.45)]"
                  }`}
                >
                  <div className="relative aspect-square w-full bg-white p-3 overflow-hidden">
                    <img
                      src={col.image}
                      alt={`${col.title} — ${col.subtitle} | Awadh Mewa`}
                      width={300}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-2.5 bottom-2.5 w-8 h-8 rounded-full bg-[#8D2626] text-white flex items-center justify-center shadow transition-all duration-300 ${
                        active
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="px-2.5 py-3 flex-1 w-full flex flex-col items-center justify-center border-t border-[#f3eee6]">
                    <span
                      className={`text-[13.5px] sm:text-[14.5px] font-semibold leading-snug transition-colors ${
                        active
                          ? "text-[#8D2626]"
                          : "text-[#1C1C1C] group-hover:text-[#8D2626]"
                      }`}
                    >
                      {col.title}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#b08a00] mt-0.5">
                      {col.productCount} Items
                    </span>
                    <span
                      className={`block h-[2px] rounded-full mt-1.5 transition-all duration-300 ${
                        active
                          ? "w-11 bg-[#8D2626]"
                          : "w-5 bg-[#FECC09] group-hover:w-11 group-hover:bg-[#8D2626]"
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Main Marketplace Catalog Section */}
        <section
          id="catalog-grid"
          className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-6 pb-12 scroll-mt-28"
        >
          <div className="lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8 items-start">
            {/* Desktop Left Sidebar */}
            <aside className="hidden lg:block sticky top-36 bg-white border border-[#EFE7DA] rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1C1C1C] mb-4">
                <SlidersHorizontal className="w-4 h-4 text-[#8D2626]" />
                <span>Filter Marketplace</span>
              </div>
              <FilterPanelContent />
            </aside>

            {/* Right Product Grid Column */}
            <div>
              {/* Collection Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#EFE7DA]">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FBF6EE] border border-[#e3d8c6] text-xs font-bold text-[#1C1C1C]"
                  >
                    <Filter className="w-3.5 h-3.5 text-[#8D2626]" />
                    Filters
                  </button>

                  <p className="text-xs sm:text-sm text-[#857B70]">
                    Showing{" "}
                    <strong className="text-[#1C1C1C]">
                      {filteredProducts.length}
                    </strong>{" "}
                    of {PRODUCTS.length} products
                    {searchQuery.trim() && (
                      <>
                        {" "}
                        for <strong className="text-[#8D2626]">&ldquo;{searchQuery}&rdquo;</strong>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <label className="sr-only" htmlFor="sort-select">
                    Sort products
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-9 pl-3.5 pr-8 rounded-full border border-[#e3d8c6] bg-white text-xs sm:text-sm font-medium text-[#1C1C1C] outline-none focus:border-[#8D2626]"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="discount">Biggest Savings</option>
                  </select>

                  <div className="hidden xl:flex items-center border border-[#e3d8c6] rounded-full p-0.5 bg-[#FBF6EE]">
                    <button
                      type="button"
                      aria-label="3 column grid"
                      onClick={() => setGridCols(3)}
                      className={`p-1.5 rounded-full transition ${
                        gridCols === 3
                          ? "bg-[#8D2626] text-white"
                          : "text-[#857B70] hover:text-[#1C1C1C]"
                      }`}
                    >
                      <Grid2X2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="4 column grid"
                      onClick={() => setGridCols(4)}
                      className={`p-1.5 rounded-full transition ${
                        gridCols === 4
                          ? "bg-[#8D2626] text-white"
                          : "text-[#857B70] hover:text-[#1C1C1C]"
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  {selectedCollection !== "dry-fruits" && (
                    <button
                      type="button"
                      onClick={() => setSelectedCollection("dry-fruits")}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8D2626]/10 text-[#8D2626] text-xs font-semibold"
                    >
                      <span>Category: {activeColObj.title}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedPriceRange !== "all" && (
                    <button
                      type="button"
                      onClick={() => setSelectedPriceRange("all")}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8D2626]/10 text-[#8D2626] text-xs font-semibold"
                    >
                      <span>
                        {PRICE_RANGES.find((r) => r.key === selectedPriceRange)?.label}
                      </span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedTag && (
                    <button
                      type="button"
                      onClick={() => setSelectedTag(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8D2626]/10 text-[#8D2626] text-xs font-semibold"
                    >
                      <span>Tag: {selectedTag}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8D2626]/10 text-[#8D2626] text-xs font-semibold"
                    >
                      <span>Search: {searchQuery}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-xs font-bold text-[#8D2626] underline ml-1"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="py-16 px-6 text-center rounded-3xl border border-[#EFE7DA] bg-[#FBF6EE]">
                  <p className="text-lg font-bold text-[#1C1C1C] mb-2">
                    No dry fruits matched your filters
                  </p>
                  <p className="text-sm text-[#857B70] mb-5">
                    Try clearing one of the active filters or searching another nut variety.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-6 py-2.5 rounded-full bg-[#8D2626] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Show All Dry Fruits
                  </button>
                </div>
              ) : (
                <div
                  className={`grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 ${
                    gridCols === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
                  }`}
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Secondary Banner */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 py-4">
          <div className="relative rounded-3xl overflow-hidden border border-[#EFE7DA] shadow-sm bg-gradient-to-r from-[#4b0e0e] via-[#6E1C1C] to-[#8D2626] grid md:grid-cols-[1.45fr_340px] items-stretch">
            <div className="p-6 sm:p-10 text-white flex flex-col justify-center">
              <span className="inline-block self-start text-[10.5px] font-bold uppercase tracking-[0.16em] bg-[#FECC09] text-[#1C1C1C] px-3 py-1 rounded-full mb-3">
                Pooja, Wedding &amp; Festive Gifting
              </span>
              <h3 className="text-xl sm:text-3xl font-bold leading-snug">
                Royal AwadhMewa Dry Fruit Hampers &amp; Panchmeva Packs
              </h3>
              <p className="text-xs sm:text-sm text-white/85 mt-2 mb-5 max-w-lg">
                Bulk pricing on W180 Kaju, Mamra Badam, Iranian Pista &amp; Kashmiri Saffron packs across Ayodhya, Lucknow, UP &amp; Bihar.
              </p>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center self-start gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#111] text-xs font-bold uppercase tracking-wider hover:brightness-95 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>
            <div className="bg-[#FBF6EE] p-4 sm:p-5 flex items-center justify-center border-t md:border-t-0 md:border-l border-[#EFE7DA]">
              <img
                src={BRAND_ASSETS.mobileHeroBanner}
                alt="Awadh Mewa Festive Dry Fruit Hampers and Panchmeva Pooja Pouches"
                width={692}
                height={756}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[280px] object-contain rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Customer Testimonials (mirrors #quotes_161233902002cf5900 .sft-card) */}
        <section className="bg-gradient-to-b from-white to-[#FBF6EE] py-14 mt-6">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center text-center mb-8">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.18em] uppercase text-[#b08a00] mb-2">
                Verified UP &amp; Bihar Patrons
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1C] pb-4 relative inline-block">
                What Our Customers Say
                <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-14 h-[3px] rounded-full bg-gradient-to-r from-[#8D2626] to-[#FECC09]" />
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.name}
                  className="relative flex flex-col bg-white border border-[#EFE7DA] rounded-[20px] p-7 shadow-[0_12px_30px_-22px_rgba(60,12,12,0.35)] hover:-translate-y-1.5 hover:border-[#8D2626]/25 transition-all duration-300 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-1 font-serif text-[110px] leading-none text-[#8D2626] opacity-[0.06] pointer-events-none select-none"
                  >
                    &ldquo;
                  </span>
                  <div className="w-11 h-11 rounded-[14px] bg-[#8D2626] text-[#FECC09] flex items-center justify-center mb-5 shadow-[0_10px_18px_-10px_rgba(141,38,38,0.8)]">
                    <Quote className="w-5 h-5" />
                  </div>
                  <p className="flex-1 text-[14.5px] leading-[1.75] text-[#3b3b3b]">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-dashed border-[#eadfcd]">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FECC09] to-[#f5b700] text-[#5a1414] font-bold text-sm flex items-center justify-center shrink-0">
                      {item.name
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <strong className="block text-[15px] font-bold text-[#1C1C1C]">
                        {item.name}
                      </strong>
                      <span className="block text-xs text-[#8a7f70]">
                        {item.city}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO / Heritage Content Block */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-10 pb-2">
          <div className="rounded-3xl bg-[#FBF6EE] border border-[#EFE7DA] p-6 sm:p-10">
            <h2 className="text-lg sm:text-xl font-bold text-[#8D2626] mb-3">
              AwadhMewa — Sacred Purity of Ayodhya for Pooja, Fasting &amp; Everyday Nutrition
            </h2>
            <p className="text-xs sm:text-sm text-[#4a443c] leading-relaxed mb-3">
              Rooted in the heritage of Ayodhya Dham &amp; Lucknow, AwadhMewa brings pure, unpolished dry fruits and sacred Panchmeva essentials directly to households across Uttar Pradesh, Bihar, and India. Whether you are preparing pooja prasad, vrat thalis, festive sweets, or wedding shagun hampers, our California &amp; Mamra Almonds, Goan Cashews, Iranian Pista, Kashmiri Walnuts, Afghani Anjeer, and Pampore Saffron ensure purity in every bite.
            </p>
            <p className="text-xs sm:text-sm text-[#4a443c] leading-relaxed">
              Every pouch is hygienically sealed for maximum crunch and freshness, with convenient 250 gms, 500 gms, and 1 kg pack options so you can stock your pantry effortlessly.
            </p>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating WhatsApp CTA */}
      <a
        href={STORE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-[#111] font-bold text-xs shadow-[0_12px_30px_-8px_rgba(37,211,102,0.75)] hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[110] lg:hidden flex">
          <div
            className="absolute inset-0 bg-[#140606]/55"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-[min(86vw,340px)] h-full bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 bg-[#8D2626] text-white">
              <span className="font-bold text-sm uppercase tracking-wider">
                Filter Dry Fruits
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanelContent />
            </div>
          </div>
        </div>
      )}

      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <ToastNotification />
    </div>
  );
}
