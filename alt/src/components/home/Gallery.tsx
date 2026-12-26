"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Gallery() {
  const product = products[0];
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const section = root.current!, row = track.current!;
      section.classList.add("is-horizontal");
      const distance = () => row.scrollWidth - window.innerWidth;
      const move = gsap.to(row, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.utils.toArray<HTMLElement>(".collection-card", row).forEach((card) => {
        gsap.fromTo(card, { scale: 0.86, opacity: 0.35 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: move, start: "left 100%", end: "left 55%", scrub: true } });
        gsap.fromTo(card.querySelector(".card-image-link"), { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      });
      // Keyboard users: bring a focused card into view by scrolling the page, not the row.
      const focus = (event: FocusEvent) => {
        const card = (event.target as HTMLElement).closest<HTMLElement>(".collection-card, .gallery-end");
        const trigger = move.scrollTrigger!;
        if (!card || !(event.target as HTMLElement).matches(":focus-visible")) return;
        section.scrollLeft = 0;
        window.scrollTo(0, trigger.start + gsap.utils.clamp(0, distance(), card.offsetLeft - window.innerWidth * 0.3));
      };
      row.addEventListener("focusin", focus);
      return () => { row.removeEventListener("focusin", focus); section.classList.remove("is-horizontal"); };
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="gallery-section" id="collection" aria-labelledby="collection-title">
      <div ref={track} className="gallery-track">
        <header className="gallery-intro">
          <p className="overline">The collection</p>
          <h2 id="collection-title" data-split>Made to <em>move.</em></h2>
          <p>One hoodie, {product.colorways.length} colourways. Keep scrolling.</p>
        </header>
        {product.colorways.map((c, i) => <ProductCard key={c.id} product={product} colorId={c.id} index={i} />)}
        <div className="gallery-end">
          <p>Designed for the space between going somewhere and being everywhere.</p>
          <Link href="/shop" className="text-button">Shop the capsule <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}
