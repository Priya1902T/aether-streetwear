import Image from 'next/image';
import Link from 'next/link';
import { photos } from '@/data/products';
import Reveal from '@/components/Reveal/Reveal';
import styles from './FeaturedCollections.module.css';

const tiles = [
  { label: "Men's", href: '/shop?c=men', image: photos.menCollection },
  { label: "Women's", href: '/shop?c=women', image: photos.womenCollection },
  { label: 'New Arrivals', href: '/shop?c=new', image: photos.newArrivals },
  { label: 'Bestsellers', href: '/shop?c=bestseller', image: photos.bestsellers },
];

export default function FeaturedCollections() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.bg} />
      <p className={styles.vert} aria-hidden="true">風格は永遠だ</p>
      <div className={styles.sealRed} aria-hidden="true">風格</div>

      <div className={styles.inner}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>Featured Collections</p>
          <h2 className={styles.title}>Iconic Pieces</h2>
          <p className={styles.text}>Timeless designs. Premium comfort. Built for every season.</p>
          <Link href="/shop" className={styles.explore}>
            Explore all <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <Reveal className={styles.tiles} stagger={0.12}>
          {tiles.map((t) => (
            <Link key={t.label} href={t.href} className={styles.tile}>
              <Image src={t.image} alt={t.label} fill sizes="(max-width: 900px) 50vw, 15vw" />
              <span className={styles.shade} />
              <span className={styles.caption}>
                <strong>{t.label}</strong>
                <small>Shop now →</small>
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
