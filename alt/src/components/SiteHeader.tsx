"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/Cart";
import { lockScroll } from "@/components/SmoothScroll";

export default function SiteHeader() {
  const { count, open } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [pathname]);
  const close = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  useEffect(() => (menuOpen ? lockScroll() : undefined), [menuOpen]);

  // Home only: a translucent bar after the hero, hidden while scrolling down.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.6);
      if (Math.abs(y - last) > 6) { setAway(y > last && y > window.innerHeight * 0.6); last = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${pathname !== "/" ? "is-solid" : `is-home ${scrolled ? "is-scrolled" : ""} ${away && !menuOpen ? "is-away" : ""}`}`}>
      <Link href="/" className="brand-mark" aria-label="Floating Garment home" onClick={close}>
        <span>FLOATING</span>
        <span>GARMENT<span className="brand-registered">®</span></span>
      </Link>
      <nav className={`main-nav ${menuOpen ? "menu-open" : ""}`} aria-label="Main">
        <Link href="/shop" onClick={close} aria-current={pathname === "/shop" ? "page" : undefined}>Shop</Link>
        <Link href="/#philosophy" onClick={close}>Story</Link>
        <span className="nav-divider" aria-hidden="true" />
        <button type="button" className="cart-trigger" aria-haspopup="dialog" onClick={() => { close(); open(); }}>
          <span>Cart ({count})</span>
          <ShoppingBag strokeWidth={1.4} size={27} aria-hidden="true" />
        </button>
      </nav>
      <button type="button" className="mobile-menu-button" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </header>
  );
}
