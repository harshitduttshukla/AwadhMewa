"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { Product } from "@/types/catalog";
import { PRODUCTS, STORE_INFO } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatInr, getDiscountPercent, isCutoutImage } from "@/lib/format";
import { productAltText } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastNotification } from "@/components/ToastNotification";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const variant = product.variants[variantIdx] ?? product.variants[0];
  const discount = getDiscountPercent(variant.price, variant.compareAtPrice);
  const wishlisted = isWishlisted(product.handle);

  const related = PRODUCTS.filter(
    (p) => p.handle !== product.handle && p.categoryHandle === product.categoryHandle
  )
    .concat(PRODUCTS.filter((p) => p.handle !== product.handle && p.categoryHandle !== product.categoryHandle))
    .slice(0, 4);

  const whatsappDirectUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Namaste AwadhMewa! I want to order ${product.title} (${variant.label}) x ${qty} (${formatInr(
      variant.price * qty
    )}).`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header activeCollection={product.categoryHandle} />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-[#FBF6EE] border-b border-[#EFE7DA]">
          <nav aria-label="Breadcrumb" className="max-w-[1480px] mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-1.5 text-xs text-[#857B70] overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-[#8D2626]">
              Home
            </Link>
            <span>/</span>
            <Link href="/" className="hover:text-[#8D2626]">
              Dry Fruits
            </Link>
            <span>/</span>
            <Link
              href={`/collections/${product.categoryHandle}`}
              className="hover:text-[#8D2626]"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#8D2626] font-semibold">{product.title}</span>
          </nav>
        </div>

        {/* Main Product Single */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Gallery */}
            <div className="space-y-4">
              <div
                className={`relative aspect-[4/5] max-h-[580px] mx-auto w-full rounded-3xl border border-[#EFE7DA] overflow-hidden flex items-center justify-center ${
                  isCutoutImage(product.images[imageIdx] ?? product.images[0])
                    ? "bg-white"
                    : "bg-[#FBF6EE]"
                }`}
              >
                {discount > 0 && (
                  <span className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#8D2626] text-white text-xs font-bold shadow">
                    <b className="text-[#FECC09]">{discount}%</b> OFF
                  </span>
                )}
                <img
                  src={product.images[imageIdx] ?? product.images[0]}
                  alt={productAltText(product)}
                  width={
                    isCutoutImage(product.images[imageIdx] ?? product.images[0])
                      ? 500
                      : 756
                  }
                  height={
                    isCutoutImage(product.images[imageIdx] ?? product.images[0])
                      ? 500
                      : 1344
                  }
                  fetchPriority="high"
                  decoding="sync"
                  className={`w-full h-full ${
                    isCutoutImage(product.images[imageIdx] ?? product.images[0])
                      ? "object-contain p-8 sm:p-12"
                      : "object-cover object-[50%_45%]"
                  }`}
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3 justify-center lg:justify-start">
                  {product.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      aria-label={`View image ${i + 1} of ${product.title}`}
                      onClick={() => setImageIdx(i)}
                      className={`w-20 h-24 rounded-2xl bg-[#FBF6EE] border-2 overflow-hidden transition ${
                        i === imageIdx
                          ? "border-[#8D2626]"
                          : "border-[#EFE7DA] hover:border-[#8D2626]/40"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        width={isCutoutImage(img) ? 500 : 756}
                        height={isCutoutImage(img) ? 500 : 1344}
                        decoding="async"
                        className={`w-full h-full ${
                          isCutoutImage(img)
                            ? "object-contain p-2 bg-white"
                            : "object-cover object-[50%_45%]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#b08a00] mb-2">
                <span>{product.category}</span>
                {product.origin && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-[#8D2626]">
                      <MapPin className="w-3.5 h-3.5" /> Origin: {product.origin}
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1C1C1C] leading-tight mb-3">
                {product.title}
              </h1>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-0.5 text-[#FECC09]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#1C1C1C]">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#2f7d4f]/10 text-[#2f7d4f] font-bold">
                  In Stock
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-extrabold text-[#8D2626]">
                  {formatInr(variant.price)}
                </span>
                {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
                  <s className="text-lg text-[#a49a8d]">
                    {formatInr(variant.compareAtPrice)}
                  </s>
                )}
                <span className="text-xs text-[#857B70]">(Inclusive of all taxes)</span>
              </div>

              {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
                <div className="inline-flex px-3 py-1 rounded-lg bg-[#FFF6D6] text-[#6E1C1C] text-xs font-bold mb-5">
                  You save {formatInr(variant.compareAtPrice - variant.price)} on this pack
                </div>
              )}

              <p className="text-sm sm:text-base text-[#4a443c] leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Weight Selector */}
              <div className="mb-6">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#857B70] mb-2.5">
                  Select Weight (SKU: {variant.sku})
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className={`px-5 py-2.5 rounded-full text-sm font-bold border transition ${
                        idx === variantIdx
                          ? "bg-[#8D2626] border-[#8D2626] text-white shadow-[0_8px_16px_-8px_rgba(141,38,38,0.8)]"
                          : "bg-white border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626]"
                      }`}
                    >
                      {v.label} — {formatInr(v.price)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty & CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center justify-between w-32 h-12 px-2 rounded-full border border-[#e6dccb] bg-[#FBF6EE]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-base font-bold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, variant, qty);
                    openCart();
                  }}
                  className="flex-1 min-w-[200px] h-12 px-6 rounded-full bg-[#8D2626] hover:bg-[#6E1C1C] text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_12px_24px_-14px_rgba(141,38,38,0.9)] transition"
                >
                  <ShoppingBag className="w-4 h-4 text-[#FECC09]" />
                  Add to Cart
                </button>

                <button
                  type="button"
                  aria-label="Wishlist"
                  onClick={() => toggleWishlist(product.handle, product.title)}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition ${
                    wishlisted
                      ? "bg-[#8D2626] border-[#8D2626] text-white"
                      : "border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626]"
                  }`}
                >
                  <Heart
                    className="w-5 h-5"
                    fill={wishlisted ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-full bg-[#FECC09] hover:brightness-95 text-[#1C1C1C] text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 mb-6 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Buy Instantly via WhatsApp
              </a>

              {/* Product Highlights */}
              <div className="rounded-2xl bg-[#FBF6EE] border border-[#EFE7DA] p-5 space-y-3">
                {product.highlights.map((hl) => (
                  <div key={hl} className="flex items-center gap-2.5 text-sm text-[#1C1C1C]">
                    <Check className="w-4 h-4 text-[#2f7d4f] shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#EFE7DA] flex flex-wrap gap-5 text-xs text-[#857B70]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#8D2626]" />
                    {product.shelfLife}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#8D2626]" />
                    Free Shipping over Rs. 1,500 (UP &amp; Bihar)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* You May Also Like */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-8 pb-12 border-t border-[#EFE7DA]">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.18em] uppercase text-[#b08a00] mb-1.5">
              Curated For You
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1C]">
              You May Also Like
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <ToastNotification />
    </div>
  );
}
