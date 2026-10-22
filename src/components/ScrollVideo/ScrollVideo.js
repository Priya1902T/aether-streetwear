'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ScrollVideo.module.css';

// A tall section with a sticky stage. Scrolling scrubs the rotating-tee video
// (so the user "spins" the garment) while callouts fade through on a GSAP timeline.
export default function ScrollVideo() {
  const root = useRef();
  const video = useRef();
  const degrees = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const v = video.current;
    const proxy = { t: 0 };

    const seek = (progress) => {
      if (!v.duration) return;
      gsap.to(proxy, {
        t: progress * (v.duration - 0.05),
        duration: 0.45,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => {
          if (Math.abs(v.currentTime - proxy.t) > 0.02) v.currentTime = proxy.t;
        },
      });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            seek(self.progress);
            degrees.current.textContent = `${String(Math.round(self.progress * 360)).padStart(3, '0')}°`;
          },
        },
      });

      // Card entrance
      tl.fromTo(`.${styles.card}`, { scale: 0.82, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 0.12 }, 0)
        .fromTo(`.${styles.intro}`, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.1 }, 0.02);

      // Callouts pass through one by one
      const calls = gsap.utils.toArray(`.${styles.call}`);
      calls.forEach((el, i) => {
        const at = 0.18 + i * 0.25;
        tl.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.07 }, at).to(el, { opacity: 0, y: -40, duration: 0.07 }, at + 0.15);
      });

      // Progress rail
      tl.fromTo(`.${styles.rail} i`, { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
      tl.to(`.${styles.intro}`, { opacity: 0, x: -30, duration: 0.08 }, 0.9);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={styles.section} aria-label="Rotating 3D tee">
      <div className={styles.sticky}>
        <div className={styles.glow} />

        <div className={styles.intro}>
          <p className={styles.eyebrow}>The Drop in 3D</p>
          <h2 className={styles.title}>Seen from<br />every angle</h2>
          <p className={styles.hint}>Scroll to spin</p>
        </div>

        <div className={styles.card}>
          <video
            ref={video}
            className={styles.video}
            src="/video/showcase.mp4"
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
          />
          <span className={styles.frameTL} />
          <span className={styles.frameBR} />
        </div>

        <div className={styles.callouts}>
          <div className={styles.call}>
            <span>01</span>
            <h3>Heavyweight Cotton</h3>
            <p>Dense 240 GSM jersey that hangs with structure.</p>
          </div>
          <div className={styles.call}>
            <span>02</span>
            <h3>Oversized Drop Shoulder</h3>
            <p>A boxy, relaxed cut that sits right on the frame.</p>
          </div>
          <div className={styles.call}>
            <span>03</span>
            <h3>Back-Print Graphic</h3>
            <p>Detailed screen print, built to survive the wash.</p>
          </div>
        </div>

        <div className={styles.meter}>
          <span ref={degrees} className={styles.deg}>000°</span>
          <span className={styles.rail}><i /></span>
        </div>
      </div>
    </section>
  );
}
