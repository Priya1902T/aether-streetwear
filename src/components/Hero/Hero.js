'use client';

import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { photos } from '@/data/products';
import styles from './Hero.module.css';

const heroLinks = [
  { label: 'Hoodies', href: '/shop?c=hoodie' },
  { label: 'Sweatshirts', href: '/shop?c=sweatshirt' },
  { label: 'Tees', href: '/shop?c=tee' },
  { label: 'Jackets', href: '/shop?c=jacket' },
  { label: 'More', href: '/shop' },
];

export default function Hero() {
  const ref = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from(`.${styles.eyebrow}`, { opacity: 0, y: 20, duration: 0.7 })
        .from(`.${styles.title} span`, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.12 }, '-=0.3')
        .from(`.${styles.sub}`, { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
        .from(`.${styles.cta}`, { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
        .from(`.${styles.photo}`, { opacity: 0, x: 60, duration: 1.1, stagger: 0.15 }, 0.2);

      // Scroll choreography: copy lifts away, the two photos drift at different speeds
      const scrub = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(`.${styles.copy}`, { yPercent: -25, opacity: 0.1, ease: 'none', scrollTrigger: scrub });
      gsap.to(`.${styles.photoA}`, { yPercent: -10, ease: 'none', scrollTrigger: scrub });
      gsap.to(`.${styles.photoB}`, { yPercent: -24, ease: 'none', scrollTrigger: scrub });
      gsap.to([`.${styles.sealBig}`, `.${styles.sealSmall}`], { yPercent: -60, ease: 'none', scrollTrigger: scrub });

      // Magnetic CTA
      const cta = ref.current.querySelector(`.${styles.cta}`);
      const xTo = gsap.quickTo(cta, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(cta, 'y', { duration: 0.5, ease: 'power3' });
      const move = (e) => {
        const r = cta.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const leave = () => { xTo(0); yTo(0); };
      cta.addEventListener('mousemove', move);
      cta.addEventListener('mouseleave', leave);
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.paper} />

      {/* Seals & vertical Japanese lettering */}
      <div className={styles.sealBig} aria-hidden="true">
        <span>撮影衣裳風格永遠自分着</span>
      </div>
      <div className={styles.sealSmall} aria-hidden="true">炎</div>
      <p className={styles.vertLeft} aria-hidden="true">自分らしさを着る</p>
      <p className={styles.vertRight} aria-hidden="true">風格は永遠だ</p>
      <div className={styles.sealRight} aria-hidden="true">風格</div>

      <div className={styles.copy}>
        <p className={styles.eyebrow}>Premium Streetwear</p>
        <h1 className={styles.title}>
          <span>Wear your</span>
          <span>Story</span>
        </h1>
        <p className={styles.sub}>
          {heroLinks.map((l, i) => (
            <React.Fragment key={l.label}>
              <Link href={l.href}>{l.label}</Link>
              {i < heroLinks.length - 1 && <em> / </em>}
            </React.Fragment>
          ))}
        </p>
        <Link href="/shop" className={styles.cta}>
          Shop Now <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className={styles.photos}>
        <div className={`${styles.photo} ${styles.photoA}`}>
          <Image src={photos.heroA} alt="Model in a green graphic hoodie" fill priority sizes="(max-width: 900px) 50vw, 24vw" />
        </div>
        <div className={`${styles.photo} ${styles.photoB}`}>
          <Image src={photos.heroB} alt="Model in a graphic hoodie" fill priority sizes="(max-width: 900px) 50vw, 24vw" />
        </div>
      </div>
    </section>
  );
}
