"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatInr, isCutoutImage } from "@/lib/format";

export function WishlistDrawer() {
  const { wishlist, isWishlistOpen, closeWishlist, toggleWishlist, addToCart, openCart } =
    useStore();

  if (!isWishlistOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.handle));

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div
        className="absolute inset-0 bg-[#140606]/55 backdrop-blur-[1px]"
        onClick={closeWishlist}
      />

      <aside
        aria-label="Wishlist"
        className="relative w-full max-w-[400px] h-full bg-white flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-4 bg-[#8D2626] text-white">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#FECC09]" />
            <h2 className="text-base font-bold">
              Saved Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close wishlist"
            onClick={closeWishlist}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-14 h-14 rounded-full bg-[#FBF6EE] text-[#8D2626] flex items-center justify-center mb-3 border border-[#EFE7DA]">
                <Heart className="w-6 h-6" />
              </div>
              <p className="text-base font-bold text-[#1C1C1C] mb-1">
                No saved dry fruits yet
              </p>
              <p className="text-xs text-[#857B70]">
                Tap the heart icon on any product to save your favourites here.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {savedProducts.map((product) => {
                const v = product.variants[0];
                return (
                  <li
                    key={product.id}
                    className="flex gap-3 p-3 rounded-2xl border border-[#EFE7DA]"
                  >
                    <Link
                      href={`/products/${product.handle}`}
                      onClick={closeWishlist}
                      className="w-16 h-20 rounded-xl bg-[#FBF6EE] shrink-0 overflow-hidden border border-[#EFE7DA]"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className={`w-full h-full ${
                          isCutoutImage(product.images[0])
                            ? "object-contain p-1 bg-white"
                            : "object-cover object-[50%_45%]"
                        }`}
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${product.handle}`}
                          onClick={closeWishlist}
                          className="text-sm font-semibold text-[#1C1C1C] hover:text-[#8D2626] line-clamp-1"
                        >
                          {product.title}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Remove ${product.title} from wishlist`}
                          onClick={() =>
                            toggleWishlist(product.handle, product.title)
                          }
                          className="text-[#857B70] hover:text-[#8D2626]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs font-bold text-[#8D2626] mt-0.5">
                        {formatInr(v.price)} ({v.label})
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product, v, 1);
                          closeWishlist();
                          openCart();
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8D2626] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#6E1C1C]"
                      >
                        <ShoppingBag className="w-3 h-3 text-[#FECC09]" />
                        Move to Cart
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
