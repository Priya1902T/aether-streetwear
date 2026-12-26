"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/Cart";
import { formatPrice } from "@/config/store";
import { getColorway, type Product } from "@/data/products";

export default function ProductCard({ product, colorId, index }: { product: Product; colorId: string; index: number }) {
  const color = getColorway(product, colorId);
  const { add } = useCart();
  const [picking, setPicking] = useState(false);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const href = `/product/${product.slug}?color=${color.id}`;

  useEffect(() => {
    if (!picking) return;
    root.current?.querySelector<HTMLButtonElement>(".quick-sizes button:not(:disabled)")?.focus();
    const dismiss = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") { setPicking(false); trigger.current?.focus(); }
      } else if (!root.current?.contains(e.target as Node)) setPicking(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => { document.removeEventListener("keydown", dismiss); document.removeEventListener("pointerdown", dismiss); };
  }, [picking]);

  return (
    <article className={`collection-card collection-card-${(index % 3) + 1}`} ref={root}>
      <div className="collection-product-image">
        <Link href={href} className="card-image-link" aria-label={`View ${product.name} in ${color.name}`}>
          <Image src={color.images[0]} alt="" fill sizes="(max-width: 550px) 100vw, (max-width: 900px) 50vw, 33vw" className="card-hoodie" style={{ filter: color.filter }} />
        </Link>
        <span className="card-corner overline">{product.styleCode}</span>
        {!color.photographed && <span className="card-preview">Digital colour preview</span>}
        <button ref={trigger} type="button" className="card-add-button" aria-expanded={picking} aria-label={`Quick add ${color.name} ${product.name}`} onClick={() => setPicking((v) => !v)}>
          {picking ? <X size={19} /> : <Plus size={19} />}
        </button>
        <AnimatePresence>
        {picking && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="quick-sizes" role="group" aria-label="Choose a size">
            {product.sizes.map((size) => (
              <button type="button" key={size.value} disabled={!size.inStock} onClick={() => { add(product.slug, color.id, size.value); setPicking(false); trigger.current?.focus(); }}>{size.label}</button>
            ))}
          </motion.div>
        )}
        </AnimatePresence>
      </div>
      <div className="card-information">
        <div>
          <h3><Link href={href}>{product.name}</Link></h3>
          <p>{color.name} / {product.edition}</p>
          <p className="card-price">{formatPrice(product.priceInCents)}</p>
        </div>
      </div>
    </article>
  );
}
