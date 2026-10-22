'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { products, formatPrice } from '@/data/products';
import { useCart } from '@/components/Cart/CartContext';
import styles from './page.module.css';

// Interactive 3D viewer (client-only; three.js needs the browser)
const Scene = dynamic(() => import('@/components/Scene/Scene'), { ssr: false });

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addToCart } = useCart();

  const [view, setView] = useState('photo');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '#111');

  if (!product) {
    return (
      <div className={styles.notFound}>
        <p>Product not found.</p>
        <Link href="/shop">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.viewer}>
        <div className={styles.tabs}>
          <button className={view === 'photo' ? styles.tabActive : ''} onClick={() => setView('photo')}>Photo</button>
          <button className={view === '3d' ? styles.tabActive : ''} onClick={() => setView('3d')}>3D View</button>
        </div>

        {view === 'photo' ? (
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 900px) 100vw, 50vw" className={styles.photo} />
        ) : (
          <div className={styles.stage}>
            <Scene embedded modelType={product.type} color={selectedColor} />
            <p className={styles.hint}>Drag to rotate</p>
          </div>
        )}
      </div>

      <div className={styles.details}>
        <Link href="/shop" className={styles.back}>← Back to shop</Link>
        <h1>{product.name}</h1>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.optionGroup}>
          <h2>Size</h2>
          <div className={styles.sizes}>
            {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
              <button
                key={size}
                className={`${styles.sizeBtn} ${selectedSize === size ? styles.active : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.optionGroup}>
          <h2>Colour</h2>
          <div className={styles.colors}>
            {product.colors.map((color) => (
              <button
                key={color}
                aria-label={`Colour ${color}`}
                className={`${styles.colorBtn} ${selectedColor === color ? styles.active : ''}`}
                style={{ background: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>

        <button
          className={styles.addBtn}
          onClick={() => addToCart({ ...product, size: selectedSize, color: selectedColor })}
        >
          Add to cart - {formatPrice(product.price)}
        </button>
      </div>
    </div>
  );
}
