"use client";

import { MotionConfig } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { formatPrice, storeConfig } from "@/config/store";
import { getColorway, getProductBySlug } from "@/data/products";
import Modal from "@/components/Modal";

export type CartLine = { slug: string; color: string; size: string; quantity: number };

const STORAGE_KEY = "fg-cart-v1";
const keyOf = (l: CartLine) => `${l.slug}:${l.color}:${l.size}`;

function isValidLine(value: unknown): value is CartLine {
  const l = value as CartLine;
  const product = typeof l?.slug === "string" ? getProductBySlug(l.slug) : undefined;
  return Boolean(
    product &&
    product.colorways.some((c) => c.id === l.color) &&
    product.sizes.some((s) => s.value === l.size) &&
    Number.isInteger(l.quantity) && l.quantity > 0 && l.quantity < 100,
  );
}

const CartContext = createContext<{ count: number; add: (slug: string, color: string, size: string) => void; open: () => void } | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<number>(undefined);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(stored)) setLines(stored.filter(isValidLine));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch {}
  }, [lines, loaded]);

  const add = useCallback((slug: string, color: string, size: string) => {
    const line = { slug, color, size, quantity: 1 };
    setLines((previous) => previous.some((l) => keyOf(l) === keyOf(line))
      ? previous.map((l) => keyOf(l) === keyOf(line) ? { ...l, quantity: Math.min(99, l.quantity + 1) } : l)
      : [...previous, line]);
    const product = getProductBySlug(slug)!;
    setToast(`${getColorway(product, color).name} ${product.name} (${size.toUpperCase()}) added to bag`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 3500);
  }, []);

  const change = (key: string, quantity: number) => {
    setLines((previous) => previous.map((l) => keyOf(l) === key ? { ...l, quantity: Math.min(99, quantity) } : l).filter((l) => l.quantity > 0));
    setAnnouncement(quantity > 0 ? `Quantity ${quantity}` : "Item removed from bag");
  };

  const open = useCallback(() => { setToast(""); setOpen(true); }, []);
  const close = useCallback(() => setOpen(false), []);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce((sum, l) => sum + (getProductBySlug(l.slug)!.priceInCents ?? 0) * l.quantity, 0);
  const priced = storeConfig.pricingEnabled && lines.every((l) => getProductBySlug(l.slug)!.priceInCents !== null);

  return (
    <CartContext.Provider value={{ count, add, open }}>
      <MotionConfig reducedMotion="user">
      {children}
      <div role="status" className={toast ? "toast" : "sr-only"}>
        {toast && <><Check size={17} />{toast}<button type="button" onClick={open}>View bag <ArrowRight size={14} /></button></>}
      </div>

      <Modal open={isOpen} onClose={close} className="cart-drawer" labelledBy="cart-title">
        <div className="cart-drawer-top">
          <div><p className="overline">Your selection</p><h2 id="cart-title">Shopping bag ({count})</h2></div>
          <button type="button" onClick={close} aria-label="Close bag" autoFocus><X size={25} /></button>
        </div>
        <p className="sr-only" aria-live="polite">{announcement}</p>
        {lines.length === 0 ? (
          <div className="empty-bag"><ShoppingBag size={53} strokeWidth={1} /><h3>Your bag is floating.</h3><p>Find your next everyday essential.</p></div>
        ) : (
          <ul className="cart-items">
            {lines.map((line) => {
              const product = getProductBySlug(line.slug)!;
              const color = getColorway(product, line.color);
              const label = `${product.name}, ${color.name}, size ${line.size.toUpperCase()}`;
              return (
                <li className="cart-item" key={keyOf(line)}>
                  <div className="cart-item-image"><Image src={color.images[0]} alt="" width={110} height={129} style={{ filter: color.filter }} /></div>
                  <div className="cart-item-details">
                    <h3>{product.name}</h3>
                    <p>{color.name} / Size {line.size.toUpperCase()}</p>
                    {priced && <p>{formatPrice(product.priceInCents)}</p>}
                    <div className="qty-controls">
                      <button type="button" onClick={() => change(keyOf(line), line.quantity - 1)} aria-label={`Remove one ${label}`}><Minus size={15} /></button>
                      <span>{line.quantity}</span>
                      <button type="button" onClick={() => change(keyOf(line), line.quantity + 1)} aria-label={`Add one ${label}`}><Plus size={15} /></button>
                    </div>
                    <button type="button" className="text-button" onClick={() => change(keyOf(line), 0)} aria-label={`Remove ${label}`}>Remove</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className="cart-drawer-foot">
          {priced && lines.length > 0 && <p className="subtotal"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>}
          <p>{storeConfig.checkoutUrl ? "Shipping is calculated at checkout." : "Concept storefront — checkout and pricing require a commerce backend."}</p>
          {storeConfig.checkoutUrl && lines.length > 0
            ? <a className="solid-button" href={storeConfig.checkoutUrl}>Checkout <ArrowRight size={20} /></a>
            : <button type="button" className="solid-button" disabled>Checkout unavailable in concept preview</button>}
          <button type="button" className="outline-button" onClick={close}>Continue exploring <ArrowRight size={20} /></button>
        </div>
      </Modal>
      </MotionConfig>
    </CartContext.Provider>
  );
}
