import Hero from '@/components/Hero/Hero';
import CategoryStrip from '@/components/Categories/CategoryStrip';
import ScrollVideo from '@/components/ScrollVideo/ScrollVideo';
import FeaturedCollections from '@/components/Featured/FeaturedCollections';
import PopularProducts from '@/components/Popular/PopularProducts';
import Marquee from '@/components/Marquee/Marquee';
import EditBanner from '@/components/Edit/EditBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <ScrollVideo />
      <FeaturedCollections />
      <PopularProducts />
      <Marquee />
      <EditBanner />
    </>
  );
}
