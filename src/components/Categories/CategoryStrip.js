import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/data/products';
import Reveal from '@/components/Reveal/Reveal';
import styles from './CategoryStrip.module.css';

export default function CategoryStrip() {
  return (
    <Reveal className={styles.strip} stagger={0.08} y={30}>
      {categories.map((c) => (
        <Link key={c.label} href={c.href} className={styles.item}>
          <span className={styles.thumb}>
            <Image src={c.image} alt="" fill sizes="96px" style={{ objectPosition: c.pos }} />
          </span>
          <span className={styles.label}>{c.label}</span>
        </Link>
      ))}
    </Reveal>
  );
}
