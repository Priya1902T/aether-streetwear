import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PeelStory from "@/components/effects/PeelStory";
import TexturedBand from "@/components/effects/TexturedBand";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { storeConfig } from "@/config/store";
import { FEATURED_COLORS, getColorway, getProductBySlug, HOODIE_IMAGE, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ color?: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} — Floating Garment®`,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description: product.description, images: [HOODIE_IMAGE] },
  };
}

const DETAILS = [
  ["01 — The hood", "Roomy, with a contrast lime lining.", "62% 5%"],
  ["02 — The drape", "Relaxed volume through body and sleeve.", "40% 70%"],
  ["03 — The line", "Lime piping and the chest star.", "85% 40%"],
];

export default async function ProductPage({ params, searchParams }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  const color = getColorway(product, (await searchParams).color);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    ...(storeConfig.pricingEnabled && product.priceInCents !== null
      ? { offers: { "@type": "Offer", price: product.priceInCents / 100, priceCurrency: storeConfig.currency } }
      : {}),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol><li><Link href="/">Home</Link></li><li><Link href="/shop">Shop</Link></li><li aria-current="page">{product.name}</li></ol>
      </nav>
      <ProductDetail key={color.id} product={product} initialColor={color.id} />

      <TexturedBand preset="raw">
        <section className="section-container tactile-section" aria-labelledby="construction">
          <h2 id="construction" className="section-title" data-split>Fabric &amp; construction</h2>
          <div className="detail-cards">
            {DETAILS.map(([title, text, position]) => (
              <figure key={title} data-clip>
                <div className="detail-crop"><Image src={HOODIE_IMAGE} alt={text} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectPosition: position, transformOrigin: position }} /></div>
                <figcaption><b>{title}</b><br />{text}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </TexturedBand>

      <section className="section-container tactile-section" aria-labelledby="inside">
        <h2 id="inside" className="section-title" data-split>Inside the layer</h2>
        <PeelStory />
      </section>

      <section className="section-container tactile-section" aria-labelledby="related">
        <h2 id="related" className="section-title" data-split>Complete the layer</h2>
        <div className="collection-grid" data-stagger>
          {FEATURED_COLORS.filter((id) => id !== color.id).slice(0, 2).map((id, i) => <ProductCard key={id} product={product} colorId={id} index={i} />)}
          <Link href="/shop?category=shrugs" className="empty-state">Shrugs &amp; layering<br /><em>Coming soon →</em></Link>
        </div>
      </section>
    </main>
  );
}
