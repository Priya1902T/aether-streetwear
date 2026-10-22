'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SplitHeading.module.css';

// Heading whose words rise out of a mask when scrolled into view. Use "\n" for line breaks.
export default function SplitHeading({ text, as: Tag = 'h2', className }) {
  const ref = useRef();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll(`.${styles.word} > span`), {
        yPercent: 115,
        rotate: 4,
        duration: 1,
        stagger: 0.08,
        ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [text]);

  return (
    <Tag ref={ref} className={className} aria-label={text.replace('\n', ' ')}>
      {text.split('\n').map((line, li) => (
        <span key={li} className={styles.line} aria-hidden="true">
          {line.split(' ').map((w, wi) => (
            <span key={wi} className={styles.word}>
              <span>{w}</span>{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
