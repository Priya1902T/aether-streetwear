'use client';

import React, { useState } from 'react';
import { CartProvider } from '@/components/Cart/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import ScrollProgress from '@/components/ScrollProgress/ScrollProgress';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/Cart/CartDrawer';
import useSmoothScroll from '@/hooks/useSmoothScroll';

export default function AppShell({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  useSmoothScroll();

  return (
    <CartProvider>
      <ScrollProgress />
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main>{children}</main>
      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </CartProvider>
  );
}
