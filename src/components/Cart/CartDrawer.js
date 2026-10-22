'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { formatPrice } from '@/data/products';
import { useCart } from './CartContext';
import styles from './CartDrawer.module.css';

export default function CartDrawer({ isOpen, onClose }) {
  const drawerRef = useRef();
  const mounted = useRef(false);
  const { cartItems, removeFromCart } = useCart();

  useLayoutEffect(() => {
    if (!mounted.current) {
      gsap.set(drawerRef.current, { xPercent: 100 });
      mounted.current = true;
      return;
    }
    gsap.to(drawerRef.current, { xPercent: isOpen ? 0 : 100, duration: 0.5, ease: 'power3.inOut' });
  }, [isOpen]);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div ref={drawerRef} className={styles.drawer} aria-hidden={!isOpen}>
      <div className={styles.header}>
        <h2>Your Cart</h2>
        <button onClick={onClose}>Close</button>
      </div>
      <div className={styles.items}>
        {cartItems.length === 0 ? (
          <p className={styles.empty}>Your cart is empty.</p>
        ) : (
          cartItems.map((item, i) => (
            <div key={i} className={styles.item}>
              <span>
                {item.name}
                {item.size ? ` (${item.size})` : ''}
              </span>
              <span>{formatPrice(item.price)}</span>
              <button onClick={() => removeFromCart(i)}>Remove</button>
            </div>
          ))
        )}
      </div>
      {cartItems.length > 0 && <div className={styles.total}>Total: {formatPrice(total)}</div>}
    </div>
  );
}
