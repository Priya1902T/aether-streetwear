'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import ProductCard from '@/components/Product/ProductCard';
import styles from './shop.module.css';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'hoodie', label: 'Hoodies' },
  { key: 'sweatshirt', label: 'Sweatshirts' },
  { key: 'tee', label: 'Tees' },
  { key: 'jacket', label: 'Jackets' },
  { key: 'new', label: 'New' },
  { key: 'bestseller', label: 'Bestsellers' },
];

const matches = (p, key) => {
  switch (key) {
    case 'men':
    case 'women':
      return p.gender === key || p.gender === 'unisex';
    case 'new':
    case 'bestseller':
      return p.tag === key;
    case 'all':
      return true;
    default:
      return p.category.toLowerCase() === key;
  }
};

export default function ShopView() {
  const active = useSearchParams().get('c') || 'all';
  const list = products.filter((p) => matches(p, active));

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>The Collection</p>
        <h1 className={styles.title}>Shop</h1>
      </header>

      <nav className={styles.filters} aria-label="Filter products">
        {filters.map((f) => (
          <Link
            key={f.key}
            href={f.key === 'all' ? '/shop' : `/shop?c=${f.key}`}
            className={`${styles.chip} ${active === f.key ? styles.active : ''}`}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      {list.length === 0 ? (
        <p className={styles.empty}>Nothing here yet.</p>
      ) : (
        <div className={styles.grid}>
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
