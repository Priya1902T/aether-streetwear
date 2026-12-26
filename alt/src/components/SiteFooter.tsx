"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { scrollToTop } from "@/components/SmoothScroll";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { storeConfig } from "@/config/store";
import { subscribeToDropList } from "@/lib/newsletter";
import LiquidWordmark from "@/components/effects/LiquidWordmark";

const COLUMNS = [
  { title: "Shop", links: [["All products", "/shop"], ["Hoodies", "/shop?category=hoodies"], ["Shrugs", "/shop?category=shrugs"], ["Layering essentials", "/shop?category=layering"], ["Orbit Hoodie", "/product/orbit-hoodie"]] },
  { title: "Brand", links: [["The story", "/#philosophy"], ["Craft & fabric", "/#fabric"], ["New collection", "/#collection"]] },
  { title: "Support", links: [["Size guide", "/size-guide"], ["Shipping & returns", "/support#shipping"], ["Care & FAQ", "/support#faq"]] },
];

const MESSAGES = {
  idle: "",
  loading: "Joining…",
  subscribed: "You're on the list.",
  demo: "Preview only — nothing was sent or saved. Connect an email provider in lib/newsletter.ts to go live.",
  invalid: "Enter a valid email address.",
  error: "That didn't go through. Please try again.",
};

export default function SiteFooter() {
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");
  const social = Object.entries(storeConfig.social).filter((e): e is [string, string] => Boolean(e[1]));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    if (!input.validity.valid) { setStatus("invalid"); input.focus(); return; }
    setStatus("loading");
    try { setStatus(await subscribeToDropList(input.value)); } catch { setStatus("error"); }
  }

  return (
    <footer className="site-footer">
      <div className="footer-news">
        <div>
          <p className="overline">Private drop list</p>
          <h2 data-split>First access. <em>Zero noise.</em></h2>
          <p>Early word on new colourways and capsule drops.</p>
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="drop-email" className="overline">Email address</label>
          <div className="footer-field" data-line>
            <input id="drop-email" name="email" type="email" required autoComplete="email" aria-describedby="drop-status" aria-invalid={status === "invalid"} />
            <motion.button type="submit" disabled={status === "loading"} whileHover="hover" whileTap={{ scale: 0.96 }}>
              Join the list <motion.span variants={{ hover: { x: 6 } }}><ArrowRight size={18} /></motion.span>
            </motion.button>
          </div>
          <p id="drop-status" role="status">
            <AnimatePresence mode="wait">
              <motion.span key={status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{MESSAGES[status]}</motion.span>
            </AnimatePresence>
          </p>
        </form>
      </div>

      <div className="footer-grid" data-stagger>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="overline">{column.title}</h3>
            <ul>
              {column.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
              {column.title === "Support" && storeConfig.supportEmail && <li><a href={`mailto:${storeConfig.supportEmail}`}>Contact</a></li>}
            </ul>
          </nav>
        ))}
        <div>
          <h3 className="overline">Follow</h3>
          {social.length ? (
            <ul>{social.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight size={13} /></a></li>)}</ul>
          ) : <p>Channels coming soon.</p>}
        </div>
      </div>

      <div className="wordmark-rise" data-clip><div data-drift="3"><LiquidWordmark /></div></div>

      <div className="footer-legal">
        <p>© {new Date().getFullYear()} Floating Garment®. All rights reserved.</p>
        <p>Made for wherever you&apos;re going.</p>
        <button type="button" onClick={scrollToTop}>Back to top <ArrowUp size={15} /></button>
      </div>
    </footer>
  );
}
