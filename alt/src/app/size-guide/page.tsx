import type { Metadata } from "next";
import Link from "next/link";
import SizeTable from "@/components/SizeTable";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Size guide — Floating Garment®", description: "Orbit Hoodie fit notes and measurements." };

export default function SizeGuidePage() {
  const product = products[0];
  return (
    <main className="section-container prose">
      <h1 className="page-title" data-split="chars">Size guide</h1>
      <SizeTable sizes={product.sizes} />
      <ul>{product.fitNotes.map((n) => <li key={n}>{n}</li>)}</ul>
      <Link href={`/product/${product.slug}`} className="text-button">Back to {product.name}</Link>
    </main>
  );
}
