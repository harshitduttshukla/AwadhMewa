"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Eye, Heart, Minus, Plus, Star } from "lucide-react";
import { Product } from "@/types/catalog";
import { useStore } from "@/context/StoreContext";
import { formatInr, getDiscountPercent, isCutoutImage } from "@/lib/format";
import { productAltText } from "@/lib/seo";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openQuickView, toggleWishlist, isWishlisted } = useStore();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];
  const discount = getDiscountPercent(
    activeVariant.price,
    activeVariant.compareAtPrice
  );
  const savings =
    activeVariant.compareAtPrice &&
    activeVariant.compareAtPrice > activeVariant.price
      ? activeVariant.compareAtPrice - activeVariant.price
      : 0;
  const wishlisted = isWishlisted(product.handle);
  const hasAltImg = product.images.length > 1;
  const primaryIsCutout = isCutoutImage(product.images[0]);
  const altIsCutout = hasAltImg ? isCutoutImage(product.images[1]) : false;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart(product, activeVariant, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group relative flex flex-col bg-white border border-[#EFE7DA] rounded-[18px] shadow-[0_1px_2px_rgba(28,28,28,0.04)] hover:-translate-y-1.5 hover:border-[#e4d3ba] hover:shadow-[0_22px_44px_-22px_rgba(110,28,28,0.42)] transition-all duration-300 overflow-hidden">
      {/* Image Stage */}
      <div
        className={`relative aspect-[4/5] overflow-hidden ${
          primaryIsCutout ? "bg-white" : "bg-[#FBF6EE]"
        }`}
      >
        <Link
          href={`/products/${product.handle}`}
          className="block w-full h-full relative"
          aria-label={product.title}
        >
          <img
            src={product.images[0]}
            alt={productAltText(product)}
            width={primaryIsCutout ? 500 : 756}
            height={primaryIsCutout ? 500 : 1344}
            loading="lazy"
            decoding="async"
            className={`w-full h-full transition-all duration-700 ${
              primaryIsCutout
                ? "object-contain p-5"
                : "object-cover object-[50%_45%]"
            } ${
              hasAltImg
                ? "group-hover:opacity-0 group-hover:scale-105"
                : "group-hover:scale-[1.04]"
            }`}
          />
          {hasAltImg && (
            <img
              src={product.images[1]}
              alt=""
              aria-hidden="true"
              width={altIsCutout ? 500 : 756}
              height={altIsCutout ? 500 : 1344}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700 ${
                altIsCutout
                  ? "object-contain p-5 bg-white"
                  : "object-cover object-[50%_45%]"
              }`}
            />
          )}
        </Link>

        {/* Top-Left Badges */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex flex-col items-start gap-1.5 pointer-events-none">
          {discount > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#8D2626] text-white text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.04em] leading-none shadow-[0_6px_14px_-6px_rgba(110,28,28,0.7)]">
              <b className="text-[#FECC09] font-extrabold">{discount}%</b> OFF
            </span>
          )}
          {product.badge && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/95 border border-[#EFE7DA] text-[#6E1C1C] text-[10px] font-bold tracking-[0.04em] uppercase leading-none shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Top-Right Quick View + Wishlist */}
        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            title="Quick View"
            aria-label={`Quick view ${product.title}`}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#1C1C1C] shadow-[0_6px_16px_-6px_rgba(28,28,28,0.35)] flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition-all sm:opacity-0 sm:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.handle, product.title)}
            title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-label={`Wishlist ${product.title}`}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shadow-[0_6px_16px_-6px_rgba(28,28,28,0.35)] flex items-center justify-center transition-all delay-75 ${
              wishlisted
                ? "bg-[#8D2626] text-white opacity-100 translate-x-0"
                : "bg-white text-[#1C1C1C] hover:bg-[#8D2626] hover:text-white sm:opacity-0 sm:translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
            }`}
          >
            <Heart
              className="w-4 h-4"
              fill={wishlisted ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="flex-1 flex flex-col p-3 sm:p-4 text-left">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#857B70] truncate">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1C1C1C] shrink-0">
            <Star className="w-3 h-3 fill-[#FECC09] text-[#FECC09]" />
            {product.rating.toFixed(1)}
            <span className="text-[#857B70] font-normal">
              ({product.reviewCount})
            </span>
          </span>
        </div>

        <Link
          href={`/products/${product.handle}`}
          className="text-[13.5px] sm:text-[15px] font-semibold leading-[1.35] text-[#1C1C1C] hover:text-[#8D2626] line-clamp-2 min-h-[2.7em] mb-2 transition-colors"
        >
          {product.title}
        </Link>

        {/* Price Row */}
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[16px] sm:text-[18px] font-bold text-[#8D2626] tracking-[-0.01em]">
            {formatInr(activeVariant.price)}
          </span>
          {activeVariant.compareAtPrice &&
            activeVariant.compareAtPrice > activeVariant.price && (
              <s className="text-[12px] sm:text-[13px] font-medium text-[#a49a8d]">
                {formatInr(activeVariant.compareAtPrice)}
              </s>
            )}
        </div>

        {savings > 0 && (
          <span className="inline-flex self-start mt-1.5 px-2 py-0.5 rounded-md bg-[#FFF6D6] text-[#6E1C1C] text-[11px] font-bold">
            Save {formatInr(savings)}
          </span>
        )}

        {/* Weight Selector Swatches */}
        <div className="mt-auto pt-3">
          <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#857B70] mb-1.5">
            Select Weight
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.variants.map((variant, idx) => {
              const selected = idx === selectedIdx;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`h-[28px] sm:h-[30px] px-2.5 sm:px-3 rounded-full text-[11.5px] sm:text-[12.5px] font-semibold border transition-all active:scale-95 ${
                    selected
                      ? "bg-[#8D2626] border-[#8D2626] text-white shadow-[0_6px_12px_-6px_rgba(141,38,38,0.75)]"
                      : "bg-white border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626] hover:text-[#8D2626]"
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Qty Stepper + Add to Cart */}
        <form
          onSubmit={handleAdd}
          className="flex flex-wrap sm:flex-nowrap items-center gap-2 mt-3.5"
        >
          <div className="flex items-center justify-between w-full sm:w-[96px] shrink-0 h-[36px] sm:h-[40px] px-1.5 rounded-full border border-[#e6dccb] bg-[#FBF6EE]">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-full bg-white text-[#1C1C1C] shadow-xs flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition-colors active:scale-90"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-[13.5px] font-bold text-[#1C1C1C] tabular-nums px-1">
              {qty}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="w-7 h-7 rounded-full bg-white text-[#1C1C1C] shadow-xs flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition-colors active:scale-90"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="submit"
            className={`flex-1 w-full h-[38px] sm:h-[40px] px-3 rounded-full text-white text-[11.5px] sm:text-[12px] font-bold tracking-[0.06em] uppercase flex items-center justify-center gap-1.5 transition-all active:scale-[0.97] whitespace-nowrap ${
              justAdded
                ? "bg-[#2f7d4f] shadow-[0_10px_20px_-12px_rgba(47,125,79,0.9)]"
                : "bg-[#8D2626] hover:bg-[#6E1C1C] shadow-[0_10px_20px_-12px_rgba(141,38,38,0.9)]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 text-[#FECC09]" />
                <span>Added</span>
              </>
            ) : (
              <span>Add to cart</span>
            )}
          </button>
        </form>
      </div>
    </article>
  );
}
