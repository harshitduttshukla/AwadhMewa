import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://awadhmewa.vercel.app"
  ),
  title: "AwadhMewa | Ayodhya Shuddh Dry Fruits, Panchmeva & Festive Gifting",
  description:
    "Shop hand-picked California & Mamra Almonds, Goan Cashews (Kaju), Iranian Pista, Kashmiri Walnuts, Anjeer, Kimia Dates, Panchmeva Pooja Prasad & Saffron across UP, Bihar & India.",
  openGraph: {
    title: "AwadhMewa — Sacred Purity of Awadh | Dry Fruits Marketplace",
    description:
      "Shuddh Dry Fruits, Panchmeva Pooja Prasad & Royal Festive Gifting from Ayodhya & Lucknow. Free delivery over INR 1,500 across UP, Bihar & North India.",
    images: [
      {
        url: "/images/banners/dry-fruits-hero.webp",
        width: 1200,
        height: 630,
        alt: "AwadhMewa Premium Dry Fruits & Panchmeva Collection",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AwadhMewa — Sacred Purity of Awadh | Dry Fruits Marketplace",
    description:
      "Shuddh Dry Fruits, Panchmeva Pooja Prasad, Mamra Badam, Kaju, Pista, Anjeer & Dates.",
    images: ["/images/banners/dry-fruits-hero.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
