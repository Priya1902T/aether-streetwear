"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenis: Lenis | null = null;
let locks = 0;

/** Stop smooth scrolling while a dialog or the menu is open. Returns the unlock. */
export function lockScroll() {
  if (++locks === 1) { lenis?.stop(); document.documentElement.classList.add("scroll-locked"); }
  return () => {
    if (--locks === 0) { lenis?.start(); document.documentElement.classList.remove("scroll-locked"); }
  };
}

export function scrollToElement(element: HTMLElement) {
  if (lenis) lenis.scrollTo(element, { duration: 1.4 });
  else element.scrollIntoView();
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    if (locks) lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
  }, []);
  return null;
}
