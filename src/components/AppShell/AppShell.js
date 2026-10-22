'use client';

import React, { useState } from 'react';
import { CartProvider } from '@/components/Cart/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/Cart/CartDrawer';
import useSmoothScroll from '@/hooks/useSmoothScroll';

export default function AppShell({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  useSmoothScroll();

  return (
    <CartProvider>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main>{children}</main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </CartProvider>
  );
}
