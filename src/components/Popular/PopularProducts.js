import Link from 'next/link';
import { products } from '@/data/products';
import ProductCard from '@/components/Product/ProductCard';
import Reveal from '@/components/Reveal/Reveal';
import SplitHeading from '@/components/SplitHeading/SplitHeading';
import styles from './PopularProducts.module.css';

// Same five pieces as the reference layout
const popularSlugs = ['sakura-drift-hoodie', 'zen-flow-sweatshirt', 'ember-graphic-hoodie', 'lotus-tee', 'nomad-jacket'];

export default function PopularProducts() {
  const picks = popularSlugs.map((s) => products.find((p) => p.slug === s));

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Our Picks</p>
          <SplitHeading text="Popular This Week" className={styles.title} />
        </div>
        <Link href="/shop" className={styles.all}>
          View all products <span aria-hidden="true">→</span>
        </Link>
      </div>
      <Reveal className={styles.grid} stagger={0.1}>
        {picks.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Reveal>
    </section>
  );
}
