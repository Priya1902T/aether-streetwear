import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { FEATURED_COLORS, products } from "@/data/products";

export const metadata: Metadata = { title: "Shop — Floating Garment®", description: "The Floating Garment signature capsule." };

const CATEGORIES = ["All", "Hoodies", "Shrugs", "Layering"];

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const requested = (await searchParams).category?.toLowerCase();
  const active = CATEGORIES.find((c) => c.toLowerCase() === requested) ?? "All";
  const visible = products.filter((p) => active === "All" || p.category === active);
  return (
    <main className="section-container tactile-section">
      <h1 className="page-title" data-split="chars">Shop <em>the capsule.</em></h1>
      <nav className="tabs" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <Link key={c} href={c === "All" ? "/shop" : `/shop?category=${c.toLowerCase()}`} className="chip" aria-current={c === active ? "page" : undefined}>
            {c}{c !== "All" && !products.some((p) => p.category === c) ? " · Soon" : ""}
          </Link>
        ))}
      </nav>
      {visible.length ? (
        <div className="collection-grid" data-stagger>
          {visible.flatMap((p) => FEATURED_COLORS.map((id, i) => <ProductCard key={`${p.slug}-${id}`} product={p} colorId={id} index={i} />))}
        </div>
      ) : (
        <div className="empty-state"><h2>{active} are in development.</h2><p>Nothing to show yet.</p><Link href="/shop" className="text-button">See all products</Link></div>
      )}
    </main>
  );
}
