import Link from 'next/link';
import styles from './Footer.module.css';

const social = [
  { label: 'Instagram', d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01' },
  { label: 'YouTube', d: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8Zm7 1.5v5l4.5-2.5L10 9.5Z' },
  { label: 'Pinterest', d: 'M12 3a9 9 0 0 0-3.3 17.4c-.1-.8-.2-2 0-2.9l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.300 0 .8-.5 2-.8 3.100-.2.9.5 1.600 1.400 1.600 1.700 0 2.900-1.800 2.900-4.300 0-2.200-1.600-3.800-3.900-3.800-2.700 0-4.200 2-4.200 4.100 0 .8.3 1.600.7 2.100' },
  { label: 'X', d: 'M4 4l16 16M20 4 4 20' },
];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <Link href="/" className={styles.logo}>
        KURO <span className={styles.jp}>黒</span>
      </Link>
      <p className={styles.tagline}>Streetwear for the restless.</p>

      <nav className={styles.links}>
        <Link href="/shop">Shop</Link>
        <Link href="/shop?c=men">Men</Link>
        <Link href="/shop?c=women">Women</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>

      <div className={styles.right}>
        <div className={styles.social}>
          {social.map((s) => (
            <a key={s.label} href="#" aria-label={s.label}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>
        <div className={styles.pay}>
          <span>UPI</span>
          <span>VISA</span>
        </div>
      </div>
    </footer>
  );
}
