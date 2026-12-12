"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, MapPin, Minus, Plus, ShieldCheck, Star, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatInr, getDiscountPercent, isCutoutImage } from "@/lib/format";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, openCart } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setVariantIdx(0);
    setImageIdx(0);
    setQty(1);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const variant =
    quickViewProduct.variants[variantIdx] ?? quickViewProduct.variants[0];
  const discount = getDiscountPercent(variant.price, variant.compareAtPrice);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#140606]/60 backdrop-blur-[2px]"
        onClick={closeQuickView}
      />
      <div className="relative w-full max-w-[860px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-[#EFE7DA] grid md:grid-cols-2">
        <button
          type="button"
          aria-label="Close quick view"
          onClick={closeQuickView}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#FBF6EE] border border-[#EFE7DA] flex items-center justify-center text-[#1C1C1C] hover:bg-[#8D2626] hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Column */}
        <div className="bg-[#FBF6EE] p-6 flex flex-col items-center justify-center">
          <div
            className={`relative w-full max-w-[360px] aspect-[4/5] rounded-2xl border border-[#EFE7DA] overflow-hidden flex items-center justify-center ${
              isCutoutImage(
                quickViewProduct.images[imageIdx] ?? quickViewProduct.images[0]
              )
                ? "bg-white"
                : "bg-[#FBF6EE]"
            }`}
          >
            {discount > 0 && (
              <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#8D2626] text-white text-xs font-bold">
                <b className="text-[#FECC09]">{discount}%</b> OFF
              </span>
            )}
            <img
              src={quickViewProduct.images[imageIdx] ?? quickViewProduct.images[0]}
              alt={quickViewProduct.title}
              className={`w-full h-full ${
                isCutoutImage(
                  quickViewProduct.images[imageIdx] ?? quickViewProduct.images[0]
                )
                  ? "object-contain p-6"
                  : "object-cover object-[50%_45%]"
              }`}
            />
          </div>
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2.5 mt-3">
              {quickViewProduct.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImageIdx(i)}
                  className={`w-14 h-16 rounded-xl bg-white border-2 overflow-hidden ${
                    i === imageIdx ? "border-[#8D2626]" : "border-[#EFE7DA]"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className={`w-full h-full ${
                      isCutoutImage(img)
                        ? "object-contain p-1"
                        : "object-cover object-[50%_45%]"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="p-6 sm:p-7 flex flex-col">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#857B70] uppercase tracking-wider mb-1.5">
            <span>{quickViewProduct.category}</span>
            {quickViewProduct.origin && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-[#8D2626]">
                  <MapPin className="w-3 h-3" /> {quickViewProduct.origin}
                </span>
              </>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#1C1C1C] leading-snug mb-2">
            {quickViewProduct.title}
          </h2>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5 text-[#FECC09]">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span className="text-xs font-semibold text-[#1C1C1C]">
              {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} verified reviews)
            </span>
          </div>

          <div className="flex items-baseline gap-2.5 mb-3">
            <span className="text-2xl font-bold text-[#8D2626]">
              {formatInr(variant.price)}
            </span>
            {variant.compareAtPrice && variant.compareAtPrice > variant.price && (
              <s className="text-sm text-[#a49a8d]">
                {formatInr(variant.compareAtPrice)}
              </s>
            )}
          </div>

          <p className="text-sm text-[#555] leading-relaxed mb-4">
            {quickViewProduct.description}
          </p>

          <ul className="space-y-1.5 mb-5">
            {quickViewProduct.highlights.map((hl) => (
              <li
                key={hl}
                className="flex items-center gap-2 text-xs text-[#1C1C1C]"
              >
                <Check className="w-3.5 h-3.5 text-[#2f7d4f] shrink-0" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          {/* Weight Options */}
          <div className="mb-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#857B70] mb-2">
              Select Pack Weight
            </div>
            <div className="flex flex-wrap gap-2">
              {quickViewProduct.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition ${
                    idx === variantIdx
                      ? "bg-[#8D2626] border-[#8D2626] text-white"
                      : "bg-white border-[#e3d8c6] text-[#1C1C1C] hover:border-[#8D2626]"
                  }`}
                >
                  {v.label} — {formatInr(v.price)}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto flex items-center gap-3 pt-2">
            <div className="flex items-center justify-between w-28 h-11 px-2 rounded-full border border-[#e6dccb] bg-[#FBF6EE]">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-bold">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct, variant, qty);
                closeQuickView();
                openCart();
              }}
              className="flex-1 h-11 rounded-full bg-[#8D2626] hover:bg-[#6E1C1C] text-white text-xs font-bold uppercase tracking-wider transition"
            >
              Add to Cart
            </button>
          </div>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#EFE7DA] text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#857B70]">
              <ShieldCheck className="w-4 h-4 text-[#8D2626]" />
              {quickViewProduct.shelfLife}
            </span>
            <Link
              href={`/products/${quickViewProduct.handle}`}
              onClick={closeQuickView}
              className="font-semibold text-[#8D2626] hover:underline"
            >
              View Full Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
