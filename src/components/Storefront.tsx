import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastNotification } from "@/components/ToastNotification";

export function Storefront({ children, activeCollection }: { children: ReactNode; activeCollection?: string }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header activeCollection={activeCollection} />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <ToastNotification />
    </div>
  );
}
