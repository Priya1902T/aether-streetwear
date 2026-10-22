import { Suspense } from 'react';
import ShopView from './ShopView';

export const metadata = { title: 'Shop | KURO 黒' };

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopView />
    </Suspense>
  );
}
