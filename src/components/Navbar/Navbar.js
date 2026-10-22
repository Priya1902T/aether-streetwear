'use client';

import React, { useState, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { useCart } from '@/components/Cart/CartContext';
import styles from './Navbar.module.css';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Men', href: '/shop?c=men' },
  { label: 'Women', href: '/shop?c=women' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const Icon = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function Navbar({ onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();
  const mounted = useRef(false);
  const { cartItems } = useCart();

  // Mobile menu slide
  useLayoutEffect(() => {
    if (!mounted.current) {
      gsap.set(menuRef.current, { xPercent: 100 });
      mounted.current = true;
      return;
    }
    gsap.to(menuRef.current, { xPercent: menuOpen ? 0 : 100, duration: 0.6, ease: 'power3.inOut' });
  }, [menuOpen]);

  return (
    <>
      <div className={styles.topbar}>
        <span>Free shipping on orders above ₹2,999</span>
        <div className={styles.topLinks}>
          <Link href="/shop">Track Order</Link>
          <span className={styles.sep} />
          <Link href="/#contact">Help</Link>
          <span className={styles.sep} />
          <Link href="/shop">Wishlist</Link>
        </div>
      </div>

      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          KURO <span className={styles.logoJp}>黒</span>
        </Link>

        <nav className={styles.links}>
          {links.map((l) => (
            <Link key={l.label} href={l.href}>{l.label}</Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/shop" aria-label="Search">
            <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
          </Link>
          <Link href="/#contact" aria-label="Account">
            <Icon><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></Icon>
          </Link>
          <button onClick={onCartClick} className={styles.cartBtn} aria-label="Open cart">
            <Icon><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></Icon>
            <span className={styles.badge}>{cartItems.length}</span>
          </button>
          <button className={styles.menuBtn} onClick={() => setMenuOpen(true)}>Menu</button>
        </div>
      </header>

      <div ref={menuRef} className={styles.mobileMenu}>
        <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>Close</button>
        <div className={styles.mobileLinks}>
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
