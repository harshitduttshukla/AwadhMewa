"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_INFO } from "@/data/catalog";
import { formatInr, isCutoutImage } from "@/lib/format";
import { productUrl } from "@/lib/product-urls";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    cartSubtotal,
    updateQty,
    removeFromCart,
  } = useStore();

  if (!isCartOpen) return null;

  const buildWhatsAppOrderUrl = () => {
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.variantLabel}) x ${item.quantity} = ${formatInr(
          item.price * item.quantity
        )}`
    );
    const text = [
      "Namaste AwadhMewa! I would like to order:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatInr(cartSubtotal)}`,
      "Please confirm delivery charges and payment options for PIN code: ____.",
    ].join("\n");
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div
        className="absolute inset-0 bg-[#140606]/55 backdrop-blur-[1px]"
        onClick={closeCart}
      />

      <aside
        aria-label="Shopping Cart"
        className="relative w-full max-w-[430px] h-full bg-white flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#8D2626] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FECC09]" />
            <h2 className="text-base font-bold tracking-wide">
              My Dry Fruits Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#FBF6EE] text-[#8D2626] flex items-center justify-center mb-4 border border-[#EFE7DA]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#1C1C1C] mb-1.5">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#857B70] mb-5">
                Explore almonds, cashews, pistachios, dried figs and more.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="px-6 py-2.5 rounded-full bg-[#8D2626] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#6E1C1C]"
              >
                Browse Dry Fruits
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.variantId}
                  className="flex gap-3.5 p-3 rounded-2xl border border-[#EFE7DA] bg-white"
                >
                  <Link
                    href={productUrl(item.handle, item.variantId)}
                    onClick={closeCart}
                    className="w-20 h-24 rounded-xl bg-[#FBF6EE] border border-[#EFE7DA] shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={80}
                      height={96}
                      className={`w-full h-full ${
                        isCutoutImage(item.image)
                          ? "object-contain p-1.5 bg-white"
                          : "object-cover object-[50%_45%]"
                      }`}
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={productUrl(item.handle, item.variantId)}
                        onClick={closeCart}
                        className="text-sm font-semibold text-[#1C1C1C] hover:text-[#8D2626] line-clamp-1"
                      >
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeFromCart(item.variantId)}
                        className="text-[#857B70] hover:text-[#8D2626] p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-xs text-[#857B70] mt-0.5">
                      Pack: {item.variantLabel}
                    </span>
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full bg-[#FBF6EE] border border-[#e6dccb] px-1 py-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQty(item.variantId, item.quantity - 1)
                          }
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-2 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQty(item.variantId, item.quantity + 1)
                          }
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center hover:bg-[#8D2626] hover:text-white transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#8D2626]">
                        {formatInr(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#EFE7DA] bg-[#FBF6EE] p-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#857B70]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1C1C1C]">
                  {formatInr(cartSubtotal)}
                </span>
              </div>
              <p className="text-[#675b51]">
                Confirm delivery charges and payment on WhatsApp. <Link href="/ordering" onClick={closeCart} className="text-[#8D2626] underline">Ordering &amp; Delivery</Link>
              </p>
            </div>

            <div className="grid gap-2">
              <a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-full bg-[#25D366] text-[#111] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-95 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Send Cart on WhatsApp
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
