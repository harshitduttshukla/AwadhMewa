"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Product } from "@/types/catalog";
import { PRODUCTS, STORE_INFO } from "@/data/catalog";
import { getCollectionProducts, mainCollectionFor, MAMRA_HANDLES } from "@/lib/collections";
import { productUrl } from "@/lib/product-urls";
import { useStore } from "@/context/StoreContext";
import { formatInr, getDiscountPercent, isCutoutImage } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailViewProps {
  product: Product;
  initialVariantId: string;
}

export function ProductDetailView({ product, initialVariantId }: ProductDetailViewProps) {
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore();
  const [variantId, setVariantId] = useState(initialVariantId);
  const [imageIdx, setImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const variant = product.variants.find((pack) => pack.id === variantId) ?? product.variants[0];
  const discount = getDiscountPercent(variant.price, variant.compareAtPrice);
  const wishlisted = isWishlisted(product.handle);
  const image = product.images[imageIdx] ?? product.images[0];
  const cutout = isCutoutImage(image);

  const related = getCollectionProducts(mainCollectionFor(product))
    .filter((item) => item.id !== product.id)
    .slice(0, 4);
  const mamraOptions = product.handle === "mamro-small"
    ? PRODUCTS.filter((item) => item.handle !== product.handle && MAMRA_HANDLES.includes(item.handle))
    : [];

  const selectPack = (id: string) => {
    setVariantId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("variant", id);
    window.history.replaceState(null, "", url);
  };

  const whatsappDirectUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Namaste AwadhMewa! I want to order ${product.title} (${variant.label}) x ${qty} (${formatInr(
      variant.price * qty
    )} before delivery). Please confirm delivery charges and payment options for PIN code: ____.`
  )}`;

  return (
    <>
      {/* Main Product Single */}
      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 py-5 sm:py-10">
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div
              className={`relative aspect-[5/4] sm:aspect-[4/3] lg:aspect-[4/5] max-h-[580px] mx-auto w-full rounded-3xl border border-[#EFE7DA] overflow-hidden flex items-center justify-center ${
                cutout ? "bg-white" : "bg-[#FBF6EE]"
              }`}
            >
              {discount > 0 && (
                <span className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#8D2626] text-white text-xs font-bold shadow">
                  <b className="text-[#FECC09]">{discount}%</b> OFF
                </span>
              )}
              <Image
                src={image}
                alt={product.title}
                fill
                sizes="(max-width: 1023px) calc(100vw - 32px), (max-width: 1480px) 50vw, 690px"
                priority={imageIdx === 0}
                className={cutout ? "object-contain p-3 sm:p-8" : "object-contain"}
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 justify-center lg:justify-start">
                {product.images.map((img, i) => (
                  <button
                    aria-label={`Show product image ${i + 1}`}
                    aria-pressed={imageIdx === i}
                    key={img}
                    type="button"
                    onClick={() => setImageIdx(i)}
                    className={`w-14 h-14 sm:w-20 sm:h-20 rounded-xl bg-[#FBF6EE] border-2 overflow-hidden transition ${
                      i === imageIdx
                        ? "border-[#8D2626]"
                        : "border-[#EFE7DA] hover:border-[#8D2626]/40"
                    }`}
                  >
                    <Image
                      src={img}
                      alt=""
                      width={80}
                      height={80}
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
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1C1C1C] leading-tight mb-3">
              {product.title}
            </h1>

            <p className="mb-2 text-sm font-semibold" aria-live="polite">
              {variant.inStock ? "In stock" : "Out of stock"}
            </p>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-extrabold text-[#8D2626]">
                {formatInr(variant.price)}
              </span>
              {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
                <s className="text-lg text-[#a49a8d]">
                  {formatInr(variant.compareAtPrice)}
                </s>
              )}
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
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={v.id === variant.id}
                    onClick={() => selectPack(v.id)}
                    className={`px-3 sm:px-5 py-2.5 rounded-full text-sm font-bold border transition ${
                      v.id === variant.id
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
                disabled={!variant.inStock}
                onClick={() => {
                  addToCart(product, variant, qty);
                  openCart();
                }}
                className="flex-1 min-w-[125px] h-12 px-3 sm:px-6 rounded-full bg-[#8D2626] hover:bg-[#6E1C1C] text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_12px_24px_-14px_rgba(141,38,38,0.9)] transition"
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

            {variant.inStock && <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-full bg-[#FECC09] hover:brightness-95 text-[#1C1C1C] text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 mb-6 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>}
            <p className="text-sm text-[#4a443c]">
              <Link href="/ordering" className="font-semibold text-[#8D2626] underline">Ordering &amp; Delivery</Link>
              {" · Confirm delivery, payment and returns on WhatsApp."}
            </p>

            {mamraOptions.length > 0 && (
              <section className="mt-5 bg-[#FBF6EE] rounded-2xl p-4">
                <h2 className="font-bold text-[#6E1C1C]">Compare Mamra Badam</h2>
                <ul className="mt-2 space-y-2 text-sm">
                  {mamraOptions.map((item) => (
                    <li key={item.id}>
                      <Link href={productUrl(item.handle)} className="font-semibold text-[#8D2626] underline">{item.title}</Link>
                      <span> · {item.handle === "mamro-medium" ? "Medium concave kernels" : "Jumbo kernels in a reusable jar"}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 pt-8 pb-12 border-t border-[#EFE7DA]">
        <div className="text-center mb-8">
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
    </>
  );
}
