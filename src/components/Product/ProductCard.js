'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/data/products';
import { useCart } from '@/components/Cart/CartContext';
import styles from './ProductCard.module.css';

const genderLabel = { men: "Men's", women: "Women's", unisex: 'Unisex' };

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 900px) 50vw, 20vw" className={styles.image} />
        </Link>
        <button
          className={`${styles.heart} ${liked ? styles.liked : ''}`}
          onClick={() => setLiked((v) => !v)}
          aria-label="Add to wishlist"
          aria-pressed={liked}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10Z" />
          </svg>
        </button>
      </div>
      <div className={styles.info}>
        <Link href={`/product/${product.slug}`} className={styles.name}>{product.name}</Link>
        <span className={styles.meta}>{genderLabel[product.gender]} {product.category}</span>
        <div className={styles.row}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button className={styles.add} onClick={() => addToCart({ ...product, size: 'M', color: product.colors[0] })}>
            Add +
          </button>
        </div>
        <div className={styles.dots}>
          {product.colors.map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
      </div>
    </article>
  );
}
