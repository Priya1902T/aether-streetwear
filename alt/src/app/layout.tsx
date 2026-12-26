import type { Metadata } from "next";
import { CartProvider } from "@/components/Cart";
import Motion from "@/components/Motion";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Floating Garment® — Weightless Comfort",
  description: "An editorial collection of premium hoodies and layering essentials. Designed to move with you.",
  openGraph: {
    title: "Floating Garment® — The Orbit Hoodie",
    description: "Weightless comfort. Premium hoodies and shrugs that move with you.",
    type: "website",
    images: ["/assets/orbit-hoodie.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <SmoothScroll />
          <SiteHeader />
          {children}
          <SiteFooter />
          <Motion />
        </CartProvider>
      </body>
    </html>
  );
}
