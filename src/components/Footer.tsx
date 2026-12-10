"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="bg-gradient-to-b from-[#6E1C1C] via-[#581212] to-[#3f0b0b] text-white/90 pt-14 pb-8 mt-14 border-t-4 border-[#FECC09]"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col items-start gap-3">
            <BrandLogo />
            <p className="text-xs leading-relaxed text-white/70">
              Hand-picked shuddh dry fruits, Panchmeva pooja prasad, saffron &amp; festive gifting — rooted in Ayodhya &amp; Lucknow, delivering across UP, Bihar &amp; India.
            </p>
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#25D366] text-[#111] text-xs font-bold hover:brightness-105 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Support
            </a>
          </div>

          {/* Information */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-[#FECC09] mb-4">
              Information
            </h4>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li>
                <Link href="/collections/dry-fruits" className="hover:text-[#FECC09] transition-colors">
                  All Dry Fruits
                </Link>
              </li>
              <li>
                <Link href="/collections/almonds-badam" className="hover:text-[#FECC09] transition-colors">
                  Almonds &amp; Mamra
                </Link>
              </li>
              <li>
                <Link href="/collections/cashew-nuts-kaju" className="hover:text-[#FECC09] transition-colors">
                  Cashew Nuts (Kaju)
                </Link>
              </li>
              <li>
                <Link href="/collections/pista" className="hover:text-[#FECC09] transition-colors">
                  Pistachios &amp; Pishori
                </Link>
              </li>
              <li>
                <Link href="/collections/dry-figs-anjeer" className="hover:text-[#FECC09] transition-colors">
                  Anjeer &amp; Dates
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-[#FECC09] mb-4">
              Customer Service
            </h4>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li>
                <a href={`tel:${STORE_INFO.phone}`} className="hover:text-[#FECC09] transition-colors">
                  Bulk &amp; Festive Gifting
                </a>
              </li>
              <li>
                <a href={STORE_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FECC09] transition-colors">
                  Track Order on WhatsApp
                </a>
              </li>
              <li>
                <span className="text-white/70">Shipping &amp; Returns Policy</span>
              </li>
              <li>
                <span className="text-white/70">100% Hygienic Packing</span>
              </li>
            </ul>
          </div>

          {/* Our Stores */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-[#FECC09] mb-4">
              Our Stores
            </h4>
            <div className="grid sm:grid-cols-2 gap-6">
              {STORE_INFO.stores.map((store, idx) => (
                <div
                  key={store.name}
                  className={idx === 1 ? "sm:border-l sm:border-dashed sm:border-white/15 sm:pl-6" : ""}
                >
                  <span className="inline-block text-[11px] font-bold tracking-[0.1em] uppercase text-[#FECC09] mb-2.5">
                    {store.name}
                  </span>
                  <ul className="space-y-2.5 text-[12.5px] leading-relaxed text-white/85">
                    <li className="flex items-start gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#FECC09]/15 text-[#FECC09] flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <a
                        href={store.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FECC09] transition-colors"
                      >
                        {store.address}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#FECC09]/15 text-[#FECC09] flex items-center justify-center shrink-0 mt-0.5">
                        <Phone className="w-3.5 h-3.5" />
                      </span>
                      <div className="flex flex-col">
                        {store.phones.map((ph) => (
                          <a
                            key={ph}
                            href={`tel:${ph.replace(/\s+/g, "")}`}
                            className="hover:text-[#FECC09] transition-colors"
                          >
                            {ph}
                          </a>
                        ))}
                      </div>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold tracking-[0.14em] uppercase text-[#FECC09] mb-4">
              Festive Offers
            </h4>
            <p className="text-xs text-white/75 mb-3 leading-relaxed">
              Get fresh harvest alerts and festive gifting combos directly in your inbox.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#FECC09] bg-white/10 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed for AwadhMewa harvest updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-10 rounded-full bg-white/10 border border-white/20 px-4 text-xs text-white placeholder:text-white/50 outline-none focus:border-[#FECC09]"
                />
                <button
                  type="submit"
                  className="h-10 rounded-full bg-[#FECC09] text-[#1C1C1C] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:brightness-95 transition"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 pb-12 sm:pb-0 sm:pr-44 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} AwadhMewa Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">UPI</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">RuPay</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">Visa</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">Mastercard</span>
            <span className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">COD UP &amp; Bihar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
