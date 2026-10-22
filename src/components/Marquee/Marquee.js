'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Marquee.module.css';

const words = ['Wear your story', '風格は永遠だ', 'Kuro 黒', 'Streetwear for the restless'];

// Endless ticker that speeds up with scroll velocity and flips direction when scrolling up.
export default function Marquee() {
  const track = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tween = gsap.to(track.current, { xPercent: -50, repeat: -1, duration: 28, ease: 'none' });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const dir = self.direction;
          gsap
            .timeline({ overwrite: true })
            .to(tween, { timeScale: dir * Math.min(7, 1 + Math.abs(self.getVelocity()) / 250), duration: 0.25 })
            .to(tween, { timeScale: dir, duration: 1.4 });
        },
      });
    }, track);
    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section} aria-hidden="true">
      <div ref={track} className={styles.track}>
        {[0, 1].map((g) => (
          <div key={g} className={styles.group}>
            {words.map((w, i) => (
              <React.Fragment key={w}>
                <span className={`${styles.word} ${i % 2 ? styles.solid : ''}`}>{w}</span>
                <span className={styles.star}>✦</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
