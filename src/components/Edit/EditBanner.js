import Image from 'next/image';
import Link from 'next/link';
import { photos } from '@/data/products';
import Reveal from '@/components/Reveal/Reveal';
import styles from './EditBanner.module.css';

export default function EditBanner() {
  return (
    <section className={styles.banner}>
      <div className={`${styles.cell} ${styles.text}`}>
        <div className={styles.paper} />
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>The Edit</p>
          <h2 className={styles.title}>
            More than<br />just clothes
          </h2>
          <p className={styles.line}>It&rsquo;s a mindset.</p>
          <Link href="/shop" className={styles.link}>Explore <span aria-hidden="true">→</span></Link>
        </Reveal>
        <div className={styles.seal} aria-hidden="true">風格</div>
      </div>

      <div className={styles.cell}>
        <Image src={photos.editA} alt="Model in a graphic tee" fill sizes="(max-width: 900px) 100vw, 28vw" />
      </div>
      <div className={styles.cell}>
        <Image src={photos.editB} alt="Model in a pink tee" fill sizes="(max-width: 900px) 100vw, 28vw" />
      </div>

      <div className={`${styles.cell} ${styles.stay}`}>
        <Image src={photos.editC} alt="Distressed dragon tee" fill sizes="(max-width: 900px) 100vw, 22vw" />
        <div className={styles.dark} />
        <p className={styles.stayText}>
          Stay<br />Real<br />Stay<br />Kuro
        </p>
        <div className={styles.sealSmall} aria-hidden="true">黒</div>
      </div>
    </section>
  );
}
