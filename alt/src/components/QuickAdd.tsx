"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/Cart";
import { getColorway, type Product } from "@/data/products";

export default function QuickAdd({ product, colorId }: { product: Product; colorId: string }) {
  const color = getColorway(product, colorId);
  const { add } = useCart();
  const [picking, setPicking] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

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
    <div ref={root} className="quick-add">
      <button ref={trigger} type="button" className="card-add-button" aria-expanded={picking} aria-label={`Quick add ${color.name} ${product.name}`} onClick={() => setPicking((v) => !v)}>
        {picking ? <X size={19} /> : <Plus size={19} />}
      </button>
      {picking && (
        <div className="quick-sizes" role="group" aria-label="Choose a size">
          {product.sizes.map((size) => (
            <button type="button" key={size.value} disabled={!size.inStock} onClick={() => { add(product.slug, color.id, size.value); setPicking(false); trigger.current?.focus(); }}>{size.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
