'use client';

import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ParallaxImage.module.css';

// Image that drifts inside its (overflow-hidden) parent as the page scrolls.
export default function ParallaxImage({ speed = 8, objectPosition = 'center 22%', ...imageProps }) {
  const layer = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer.current,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: layer.current.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={layer} className={styles.layer}>
      <Image fill style={{ objectFit: 'cover', objectPosition }} {...imageProps} />
    </div>
  );
}
