import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Floating Garment® — Weightless Comfort",
  description: "An editorial collection of premium hoodies and layering essentials. Designed to move with you.",
  openGraph: {
    title: "Floating Garment® — The Orbit Hoodie",
    description: "Weightless comfort. Premium hoodies and shrugs that move with you.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
