"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  User,
  X,
  ArrowRight,
} from "lucide-react";
import { NAV_CATEGORIES, PRODUCTS, STORE_INFO } from "@/data/catalog";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { formatInr, isCutoutImage } from "@/lib/format";

interface HeaderProps {
  activeCollection?: string;
  onSelectCollection?: (handle: string) => void;
  onSearchSubmit?: (query: string) => void;
}

export function Header({
  activeCollection = "dry-fruits",
  onSelectCollection,
  onSearchSubmit,
}: HeaderProps) {
  const router = useRouter();
  const { cartCount, cartSubtotal, wishlist, openCart, openWishlist } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [predictOpen, setPredictOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setPredictOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const hay = `${p.title} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

  const navigateCategory = (handle: string) => {
    setMegaOpen(false);
    setMobileDrawerOpen(false);
    if (onSelectCollection) {
      onSelectCollection(handle);
      const grid = document.getElementById("catalog-grid");
      if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(handle === "dry-fruits" ? "/collections/dry-fruits" : `/collections/${handle}`);
    }
  };

  const handleSearchForm = (e: React.FormEvent) => {
    e.preventDefault();
    setPredictOpen(false);
    setMobileSearchOpen(false);
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
      const grid = document.getElementById("catalog-grid");
      if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/collections/dry-fruits?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
          scrolled ? "shadow-[0_8px_24px_-14px_rgba(0,0,0,0.35)]" : ""
        }`}
      >
        {/* Top Announcement Bar */}
        <div className="am-ann-sheen relative overflow-hidden bg-[#6E1C1C] text-white/95 h-[32px] sm:h-[34px] text-[12px] sm:text-[12.5px]">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-6 h-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FECC09] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                {STORE_INFO.phone}
              </a>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FECC09] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-2.5 min-w-0 font-medium">
              <span className="am-truck-drive text-[#FECC09] shrink-0">
                <Truck className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </span>
              <p className="truncate tracking-[0.02em] text-[11px] sm:text-[12.5px]">
                Free Delivery over{" "}
                <strong className="inline-block bg-[#FECC09] text-[#1C1C1C] font-bold px-2 py-0.5 rounded-full mx-0.5 leading-tight">
                  INR 1500.00
                </strong>{" "}
                across{" "}
                <strong className="inline-block bg-[#FECC09] text-[#1C1C1C] font-bold px-2 py-0.5 rounded-full mx-0.5 leading-tight">
                  Ayodhya, UP &amp; Bihar
                </strong>
              </p>
            </div>

            <div className="hidden lg:flex items-center justify-end gap-3.5 text-white/85">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FECC09] transition-colors text-xs font-semibold"
              >
                Pooja &amp; Bulk Orders
              </a>
            </div>
          </div>
        </div>

        {/* Main Brand Bar */}
        <div className="bg-[#8D2626] text-white relative">
          <div className="max-w-[1480px] mx-auto px-3.5 sm:px-6 h-[62px] lg:h-[72px] grid grid-cols-[1fr_auto_1fr] lg:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 lg:gap-10">
            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden justify-self-start w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center justify-self-center lg:justify-self-start group"
              aria-label="AwadhMewa Home"
            >
              <BrandLogo className="transition-transform duration-200 group-hover:scale-[1.02]" />
            </Link>

            {/* Desktop Search + Predictive Dropdown */}
            <div
              ref={searchRef}
              className="hidden lg:block relative w-full max-w-[600px] mx-auto"
            >
              <form
                onSubmit={handleSearchForm}
                className="flex items-center bg-white rounded-full h-[44px] pl-5 pr-1 shadow-[0_2px_10px_rgba(0,0,0,0.08)] focus-within:ring-[3px] focus-within:ring-[#FECC09]/60 transition-shadow"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setPredictOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPredictOpen(true);
                    if (onSearchSubmit) onSearchSubmit(e.target.value);
                  }}
                  placeholder="Search almonds, cashews, pista, anjeer, dates..."
                  aria-label="Search products"
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[14px] text-[#1C1C1C] placeholder:text-[#8a8a8a] pr-2"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery("");
                      if (onSearchSubmit) onSearchSubmit("");
                    }}
                    className="p-1.5 text-[#857B70] hover:text-[#8D2626]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Search"
                  className="w-9 h-9 rounded-full bg-[#FECC09] text-[#8D2626] flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={2.4} />
                </button>
              </form>

              {predictOpen && searchQuery.trim().length > 0 && (
                <div className="absolute top-[calc(100%+10px)] left-0 right-0 bg-white text-[#1C1C1C] rounded-[14px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.28)] overflow-hidden z-50 border border-[#EFE7DA]">
                  <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#857B70] px-4 pt-3.5 pb-1.5">
                    Matching Dry Fruits
                  </div>
                  {searchMatches.length > 0 ? (
                    <div className="max-h-[380px] overflow-y-auto divide-y divide-[#F5EFE6]">
                      {searchMatches.map((item) => (
                        <Link
                          key={item.id}
                          href={`/products/${item.handle}`}
                          onClick={() => setPredictOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 hover:bg-[#FAF6EE] transition-colors"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.title}
                            className={`w-11 h-12 rounded-lg shrink-0 border border-[#EFE7DA] ${
                              isCutoutImage(item.images[0])
                                ? "object-contain p-1 bg-white"
                                : "object-cover object-[50%_45%] bg-[#F4F1EA]"
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-medium text-[#1C1C1C] truncate">
                              {item.title}
                            </p>
                            <p className="text-[12px] text-[#857B70]">
                              {item.category} • {item.variants[0]?.label}
                            </p>
                          </div>
                          <span className="text-[13.5px] font-bold text-[#8D2626] shrink-0">
                            {formatInr(item.variants[0]?.price ?? 0)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-4 text-sm text-[#857B70]">
                      No products matched &ldquo;{searchQuery}&rdquo;
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setPredictOpen(false);
                      if (onSearchSubmit) onSearchSubmit(searchQuery);
                    }}
                    className="w-full text-left px-4 py-3 border-t border-[#EFE7DA] text-[13px] font-semibold text-[#8D2626] hover:bg-[#FAF6EE] flex items-center justify-between"
                  >
                    <span>Show all results for &ldquo;{searchQuery}&rdquo;</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-4 lg:gap-6 justify-self-end">
              {/* Mobile Search Toggle */}
              <button
                type="button"
                aria-label="Toggle search"
                onClick={() => setMobileSearchOpen((v) => !v)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <button
                type="button"
                onClick={openWishlist}
                className="flex items-center gap-2.5 text-white group"
                aria-label="Wishlist"
              >
                <span className="relative w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center lg:bg-white/10 group-hover:bg-white/20 transition-colors">
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FECC09] text-[#1C1C1C] text-[10.5px] font-bold leading-[18px] text-center ring-2 ring-[#8D2626]">
                      {wishlist.length}
                    </span>
                  )}
                </span>
                <span className="hidden xl:flex flex-col text-left leading-tight">
                  <small className="text-[11px] opacity-75">Saved Items</small>
                  <strong className="text-[13px] font-medium">Wishlist</strong>
                </span>
              </button>

              {/* Account (Hidden on very small screens like original) */}
              <button
                type="button"
                onClick={() => {
                  const footer = document.getElementById("footer");
                  if (footer) footer.scrollIntoView({ behavior: "smooth" });
                }}
                className="hidden sm:flex items-center gap-2.5 text-white group"
              >
                <span className="w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center lg:bg-white/10 group-hover:bg-white/20 transition-colors">
                  <User className="w-5 h-5" />
                </span>
                <span className="hidden xl:flex flex-col text-left leading-tight">
                  <small className="text-[11px] opacity-75">Awadh Stores</small>
                  <strong className="text-[13px] font-medium">Ayodhya &amp; Lucknow</strong>
                </span>
              </button>

              {/* Cart */}
              <button
                type="button"
                onClick={openCart}
                className="flex items-center gap-2.5 text-white group"
                aria-label="Open Cart"
              >
                <span className="relative w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center lg:bg-white/10 group-hover:bg-white/20 transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#FECC09] text-[#1C1C1C] text-[11px] font-bold leading-[19px] text-center ring-2 ring-[#8D2626]">
                    {cartCount}
                  </span>
                </span>
                <span className="hidden lg:flex flex-col text-left leading-tight whitespace-nowrap">
                  <small className="text-[11px] opacity-75">My Cart</small>
                  <strong className="text-[13.5px] font-semibold">
                    {formatInr(cartSubtotal)}
                  </strong>
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Expandable Search */}
          {mobileSearchOpen && (
            <div className="lg:hidden px-3.5 pb-3 pt-1 bg-[#8D2626] border-t border-white/10">
              <form
                onSubmit={handleSearchForm}
                className="flex items-center bg-white rounded-full h-[42px] pl-4 pr-1"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (onSearchSubmit) onSearchSubmit(e.target.value);
                  }}
                  placeholder="Search almonds, cashews, pista..."
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-[#1C1C1C]"
                />
                <button
                  type="submit"
                  className="w-8 h-8 rounded-full bg-[#FECC09] text-[#8D2626] flex items-center justify-center shrink-0"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Desktop Sub-Navigation Bar */}
        <nav
          className="hidden lg:block bg-white border-b border-black/[0.08] relative"
          onMouseLeave={() => setMegaOpen(false)}
          aria-label="Primary Categories"
        >
          <div className="max-w-[1480px] mx-auto px-6">
            <ul className="flex items-stretch justify-center gap-x-5 xl:gap-x-6 overflow-x-auto no-scrollbar">
              {NAV_CATEGORIES.map((nav) => {
                const isActive = activeCollection === nav.handle;
                const hasMega = Boolean(nav.megaLinks);
                return (
                  <li
                    key={nav.handle}
                    className="flex"
                    onMouseEnter={() => setMegaOpen(hasMega)}
                  >
                    <Link
                      href={nav.handle === "dry-fruits" ? "/" : `/collections/${nav.handle}`}
                      onClick={(e) => {
                        if (onSelectCollection) {
                          e.preventDefault();
                          navigateCategory(nav.handle);
                        }
                      }}
                      className={`relative flex items-center gap-1.5 h-[46px] text-[12px] xl:text-[12.5px] font-medium tracking-[0.04em] uppercase whitespace-nowrap transition-colors ${
                        isActive || (hasMega && megaOpen)
                          ? "text-[#8D2626]"
                          : "text-[#1C1C1C] hover:text-[#8D2626]"
                      }`}
                    >
                      <span>{nav.label}</span>
                      {hasMega && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            megaOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                      {nav.badge && (
                        <span className="text-[9px] font-bold tracking-[0.08em] bg-[#FECC09] text-[#1C1C1C] rounded-full px-1.5 py-0.5">
                          {nav.badge}
                        </span>
                      )}
                      <span
                        className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#8D2626] transition-transform duration-200 origin-center ${
                          isActive || (hasMega && megaOpen)
                            ? "scale-x-100"
                            : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Mega Menu Panel for Dry Fruits */}
          {megaOpen && NAV_CATEGORIES[0].megaLinks && (
            <div className="absolute left-0 right-0 top-full bg-white border-t border-black/[0.08] shadow-[0_30px_60px_-20px_rgba(40,10,10,0.28)] z-50">
              <div className="h-[3px] bg-gradient-to-r from-[#8D2626] to-[#FECC09]" />
              <div className="max-w-[1480px] mx-auto px-6 py-8 grid grid-cols-[minmax(0,1fr)_320px] gap-12">
                <div>
                  <div className="flex items-end justify-between pb-4 mb-5 border-b border-black/[0.08]">
                    <div>
                      <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#b08a00] mb-1">
                        AwadhMewa Dry Fruits Collection
                      </span>
                      <h3 className="text-2xl font-bold text-[#8D2626] leading-tight">
                        Dry Fruits &amp; Premium Nuts
                      </h3>
                    </div>
                    <Link
                      href="/"
                      onClick={(e) => {
                        if (onSelectCollection) {
                          e.preventDefault();
                          navigateCategory("dry-fruits");
                        }
                      }}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#8D2626] border border-[#8D2626]/25 rounded-full px-4 py-2 hover:bg-[#8D2626] hover:text-white transition-colors"
                    >
                      <span>View All 59 Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <ul className="columns-3 gap-9">
                    {NAV_CATEGORIES[0].megaLinks.map((sub) => (
                      <li key={sub.handle} className="break-inside-avoid">
                        <Link
                          href={sub.handle === "dry-fruits" ? "/" : `/collections/${sub.handle}`}
                          onClick={(e) => {
                            if (onSelectCollection) {
                              e.preventDefault();
                              navigateCategory(sub.handle);
                            } else {
                              setMegaOpen(false);
                            }
                          }}
                          className="group flex items-center gap-2.5 py-1.5 text-[14px] text-[#2b2b2b] hover:text-[#8D2626] hover:translate-x-1 transition-all text-left"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FECC09] opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {NAV_CATEGORIES[0].promo && (
                  <Link
                    href="/"
                    onClick={(e) => {
                      if (onSelectCollection) {
                        e.preventDefault();
                        navigateCategory("dry-fruits");
                      } else {
                        setMegaOpen(false);
                      }
                    }}
                    className="group flex flex-col rounded-[14px] overflow-hidden border border-[#EFE7DA] text-left text-white bg-[#6E1C1C]"
                  >
                    <div className="relative w-full aspect-[4/3] bg-white p-3 flex items-center justify-center overflow-hidden">
                      <img
                        src={NAV_CATEGORIES[0].promo.image}
                        alt={NAV_CATEGORIES[0].promo.title}
                        width={300}
                        height={300}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between bg-gradient-to-br from-[#8D2626] to-[#561313]">
                      <div>
                        <span className="inline-block text-[10.5px] font-bold tracking-[0.14em] uppercase bg-[#FECC09] text-[#1C1C1C] px-2.5 py-1 rounded-full mb-2">
                          {NAV_CATEGORIES[0].promo.kicker}
                        </span>
                        <h4 className="text-[18px] font-bold leading-snug">
                          {NAV_CATEGORIES[0].promo.title}
                        </h4>
                        <p className="text-[12px] text-white/90 mt-1">
                          {NAV_CATEGORIES[0].promo.text}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 mt-3 text-[13px] font-bold text-[#FECC09]">
                        Shop now <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-[#140606]/50"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-[min(86vw,380px)] h-full bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-[#8D2626] text-white min-h-[64px]">
              <BrandLogo compact />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#F1ECE4]">
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSubOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-5 py-4 text-[13.5px] font-semibold tracking-[0.06em] uppercase text-[#8D2626]"
                >
                  <span>Dry Fruits</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSubOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileSubOpen && NAV_CATEGORIES[0].megaLinks && (
                  <div className="bg-[#FBF8F2] px-5 pb-4 pt-1 grid grid-cols-2 gap-x-3 gap-y-1">
                    {NAV_CATEGORIES[0].megaLinks.map((sub) => (
                      <Link
                        key={sub.handle}
                        href={sub.handle === "dry-fruits" ? "/" : `/collections/${sub.handle}`}
                        onClick={(e) => {
                          if (onSelectCollection) {
                            e.preventDefault();
                            navigateCategory(sub.handle);
                          } else {
                            setMobileDrawerOpen(false);
                          }
                        }}
                        className="text-left py-1.5 text-[13.5px] text-[#333] hover:text-[#8D2626]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_CATEGORIES.slice(1).map((nav) => (
                <Link
                  key={nav.handle}
                  href={`/collections/${nav.handle}`}
                  onClick={(e) => {
                    if (onSelectCollection) {
                      e.preventDefault();
                      navigateCategory(nav.handle);
                    } else {
                      setMobileDrawerOpen(false);
                    }
                  }}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase text-[#1C1C1C] hover:text-[#8D2626]"
                >
                  <span>{nav.label}</span>
                  {nav.badge && (
                    <span className="text-[9px] font-bold bg-[#FECC09] text-[#1C1C1C] px-2 py-0.5 rounded-full">
                      {nav.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            <div className="border-t border-[#F1ECE4] p-4 grid gap-2.5 bg-white">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 h-11 rounded-full bg-[#8D2626] text-white text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex items-center justify-center gap-2 h-11 rounded-full border border-[#8D2626]/25 text-[#8D2626] text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                {STORE_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
