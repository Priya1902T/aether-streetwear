"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/Cart";

export default function SiteHeader() {
  const { count, open } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [pathname]);
  const close = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${pathname === "/" ? `is-home ${scrolled ? "is-scrolled" : ""}` : "is-solid"}`}>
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
