"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Scroll reveals for every page, driven by data attributes:
 * data-split (words; "chars" for letters), data-clip, data-stagger, data-rule, data-line,
 * data-parallax="speed", data-drift="percent".
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      media.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 901px)" }, (context) => {
        const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;
        const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
        const enter = (trigger: Element) => ({ trigger, start: "top 85%", once: true });
        const splits: SplitText[] = [];

        all("[data-split]").forEach((el) => {
          const chars = el.dataset.split === "chars";
          const split = SplitText.create(el, { type: chars ? "words,chars" : "words", mask: "words" });
          splits.push(split);
          const parts = chars ? split.chars : split.words;
          const italic = parts.filter((p) => p.closest("em"));
          const timeline = gsap.timeline({ scrollTrigger: enter(el) });
          timeline.from(parts.filter((p) => !italic.includes(p)), { yPercent: 115, duration: 1, ease: "power4.out", stagger: chars ? 0.025 : 0.07 });
          // The italic words arrive on their own beat, leaning in.
          if (italic.length) timeline.from(italic, { yPercent: 115, xPercent: 18, skewX: -12, duration: 1.2, ease: "power3.out", stagger: 0.08 }, "-=0.7");
        });
        all("[data-clip]").forEach((el) => {
          const timeline = gsap.timeline({ scrollTrigger: enter(el) });
          timeline.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.inOut" });
          const image = el.querySelector("img");
          if (image) timeline.from(image, { scale: 1.35, duration: 1.4, ease: "power3.out", clearProps: "scale" }, 0);
        });
        all("[data-stagger]").forEach((el) => gsap.from(el.children, { y: 36, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.09, scrollTrigger: enter(el) }));
        all("[data-rule]").forEach((el) => gsap.from(el, { scaleY: 0, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 45%", scrub: true } }));
        all("[data-line]").forEach((el) => gsap.fromTo(el, { "--line": 0 }, { "--line": 1, duration: 1.4, ease: "power3.inOut", scrollTrigger: enter(el) }));
        if (!wide) return () => splits.forEach((s) => s.revert());

        all("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax) * 100;
          gsap.fromTo(el, { y: speed }, { y: -speed, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        all("[data-drift]").forEach((el) => {
          const amount = Number(el.dataset.drift);
          gsap.fromTo(el, { xPercent: amount }, { xPercent: -amount, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        return () => splits.forEach((s) => s.revert());
      });
      // Pinned sections add scroll length, so measure everything again in page order.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => { cancelled = true; media.revert(); };
  }, [pathname]);

  return null;
}
