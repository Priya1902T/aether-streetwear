import Link from 'next/link';
import { photos } from '@/data/products';
import Reveal from '@/components/Reveal/Reveal';
import ParallaxImage from '@/components/Parallax/ParallaxImage';
import SplitHeading from '@/components/SplitHeading/SplitHeading';
import styles from './EditBanner.module.css';

export default function EditBanner() {
  return (
    <section className={styles.banner}>
      <div className={`${styles.cell} ${styles.text}`}>
        <div className={styles.paper} />
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>The Edit</p>
          <SplitHeading text={'More than\njust clothes'} className={styles.title} />
          <p className={styles.line}>It&rsquo;s a mindset.</p>
          <Link href="/shop" className={styles.link}>Explore <span aria-hidden="true">→</span></Link>
        </Reveal>
        <div className={styles.seal} aria-hidden="true">風格</div>
      </div>

      <div className={styles.cell}>
        <ParallaxImage src={photos.editA} alt="Model in a graphic tee" sizes="(max-width: 900px) 100vw, 28vw" speed={9} />
      </div>
      <div className={styles.cell}>
        <ParallaxImage src={photos.editB} alt="Model in a pink tee" sizes="(max-width: 900px) 100vw, 28vw" speed={-9} />
      </div>

      <div className={`${styles.cell} ${styles.stay}`}>
        <ParallaxImage src={photos.editC} alt="Distressed dragon tee" sizes="(max-width: 900px) 100vw, 22vw" speed={9} />
        <div className={styles.dark} />
        <p className={styles.stayText}>
          Stay<br />Real<br />Stay<br />Kuro
        </p>
        <div className={styles.sealSmall} aria-hidden="true">黒</div>
      </div>
    </section>
  );
}
