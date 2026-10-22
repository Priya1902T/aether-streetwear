import Hero from '@/components/Hero/Hero';
import CategoryStrip from '@/components/Categories/CategoryStrip';
import FeaturedCollections from '@/components/Featured/FeaturedCollections';
import PopularProducts from '@/components/Popular/PopularProducts';
import EditBanner from '@/components/Edit/EditBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <FeaturedCollections />
      <PopularProducts />
      <EditBanner />
    </>
  );
}
