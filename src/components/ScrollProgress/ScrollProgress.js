'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const bar = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3, invalidateOnRefresh: true },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return <div ref={bar} className={styles.bar} aria-hidden="true" />;
}
