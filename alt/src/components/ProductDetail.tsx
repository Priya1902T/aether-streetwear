"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Expand, Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useCart } from "@/components/Cart";
import FabricLens from "@/components/effects/FabricLens";
import Modal from "@/components/Modal";
import SizeTable from "@/components/SizeTable";
import { formatPrice } from "@/config/store";
import { getColorway, specPlaceholders, type Product } from "@/data/products";

// One photograph exists, so the extra views are honest crops of it.
const VIEWS = [
  { label: "Front view", position: "50% 50%", scale: 1 },
  { label: "Hood detail crop", position: "62% 8%", scale: 2 },
  { label: "Chest and piping detail crop", position: "70% 42%", scale: 2.2 },
];

function Accordion({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = `acc-${title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="accordion">
      <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>{title}<Plus size={16} /></button></h3>
      <div id={id} className={`accordion-body ${open ? "is-open" : ""}`} inert={!open}><div>{children}</div></div>
    </div>
  );
}

export default function ProductDetail({ product, initialColor }: { product: Product; initialColor?: string }) {
  const { add } = useCart();
  const [colorId, setColorId] = useState(getColorway(product, initialColor).id);
  const [size, setSize] = useState("");
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const [view, setView] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [guide, setGuide] = useState(false);
  const timer = useRef<number>(undefined);
  const sizeGroup = useRef<HTMLFieldSetElement>(null);
  const color = getColorway(product, colorId);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const step = (by: number) => setView((v) => (v + by + VIEWS.length) % VIEWS.length);
  const selectColor = (id: string) => {
    setColorId(id);
    window.history.replaceState(null, "", `?color=${id}`);
  };

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!size) {
      setError(true);
      sizeGroup.current?.querySelector("input")?.focus();
      return;
    }
    add(product.slug, color.id, size);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1200);
  }

  const picture = (sizes: string, priority = false) => (
    <Image
      key={`${color.id}-${view}`}
      src={color.images[0]}
      alt={`${product.name} in ${color.name}, ${VIEWS[view].label.toLowerCase()}${color.photographed ? "" : " (digital colour preview)"}`}
      fill
      sizes={sizes}
      priority={priority}
      style={{ filter: color.filter, objectPosition: VIEWS[view].position, transformOrigin: VIEWS[view].position, transform: `scale(${VIEWS[view].scale})` }}
    />
  );

  return (
    <section className="pdp section-container" aria-labelledby="product-title">
      <div className="gallery">
        <FabricLens>
          <button type="button" className="gallery-stage" onClick={() => setZoomed(true)} aria-label={`Open full screen: ${VIEWS[view].label}`}>
            {picture("(max-width: 900px) 100vw, 55vw", true)}
            <Expand size={18} className="gallery-expand" aria-hidden="true" />
          </button>
        </FabricLens>
        <div className="gallery-bar">
          <div role="group" aria-label="Product views">
            {VIEWS.map((v, i) => <button type="button" key={v.label} className="chip" aria-pressed={view === i} onClick={() => setView(i)}>{v.label.replace(" crop", "")}</button>)}
          </div>
          <span>0{view + 1} / 0{VIEWS.length}</span>
        </div>
        <p className="gallery-note">{color.photographed ? "Additional angle photography coming soon." : `${color.name} is a digital colour preview, not a photograph.`}</p>
      </div>

      <form className="buy-box" onSubmit={submit} noValidate>
        <p className="overline">Signature hoodie · {product.styleCode}</p>
        <h1 id="product-title">{product.name}</h1>
        <p className="price">{formatPrice(product.priceInCents)}</p>
        <p>{product.description}</p>

        <fieldset>
          <legend>Colour: {color.name}</legend>
          <div className="swatch-row">
            {product.colorways.map((c) => (
              <button type="button" key={c.id} className={`color-swatch ${c.id === color.id ? "selected" : ""}`} style={{ "--swatch": c.hex } as React.CSSProperties} aria-label={c.name} aria-pressed={c.id === color.id} disabled={!c.available} onClick={() => selectColor(c.id)} />
            ))}
          </div>
        </fieldset>

        <fieldset ref={sizeGroup} className={`sizes ${error ? "has-error" : ""}`} aria-invalid={error} aria-describedby="size-error">
          <legend>Size</legend>
          <div>
            {product.sizes.map((s) => (
              <label key={s.value}>
                <input type="radio" name="size" value={s.value} checked={size === s.value} disabled={!s.inStock} onChange={() => { setSize(s.value); setError(false); }} />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
          <p id="size-error" className="size-error" aria-live="polite">{error ? "Please select a size" : ""}</p>
        </fieldset>
        <button type="button" className="text-button" aria-haspopup="dialog" onClick={() => setGuide(true)}>Size guide</button>

        <div className="buy-actions">
          <button type="submit" className="solid-button">{added ? "Added ✓" : `Add to bag — ${color.name}${size ? ` / ${size.toUpperCase()}` : ""}`}</button>
        </div>
        <Link href="/shop" className="text-button">Continue exploring</Link>
        <p className="service-row"><span>Signature capsule</span><span>Concept storefront preview</span></p>

        <Accordion title="Details & silhouette">
          <ul>{[...product.details, ...product.fitNotes].map((d) => <li key={d}>{d}</li>)}</ul>
        </Accordion>
        <Accordion title="Fabric & care">
          <p>Composition: {product.fabric.composition ?? specPlaceholders}</p>
          <p>Weight: {product.fabric.weightGsm ? `${product.fabric.weightGsm} gsm` : specPlaceholders}</p>
          <ul>{product.fabric.care.map((c) => <li key={c}>{c}</li>)}</ul>
        </Accordion>
        <Accordion title="Shipping & returns"><p>{product.shippingReturnsNote}</p></Accordion>
      </form>

      <Modal open={zoomed} onClose={() => setZoomed(false)} className="lightbox" labelledBy="lightbox-title">
        <div className="lightbox-inner" onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}>
          <div className="lightbox-bar">
            <h2 id="lightbox-title" className="overline">{color.name} · {VIEWS[view].label}</h2>
            <button type="button" onClick={() => setZoomed(false)} aria-label="Close" autoFocus><X /></button>
          </div>
          <div className="lightbox-image">{zoomed && picture("100vw")}</div>
          <div className="lightbox-bar">
            <button type="button" onClick={() => step(-1)} aria-label="Previous view"><ChevronLeft /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next view"><ChevronRight /></button>
          </div>
        </div>
      </Modal>

      <Modal open={guide} onClose={() => setGuide(false)} className="sheet" labelledBy="guide-title">
        <div className="lightbox-bar"><h2 id="guide-title">Size guide</h2><button type="button" onClick={() => setGuide(false)} aria-label="Close size guide" autoFocus><X /></button></div>
        <SizeTable sizes={product.sizes} />
      </Modal>
    </section>
  );
}
