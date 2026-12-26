"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import FabricTag from "@/components/effects/FabricTag";
import { HOODIE_IMAGE } from "@/data/products";

const PANELS = [
  { title: ["Less weight.", "More feeling."], text: "Nothing unnecessary. Everything considered. Floating Garment reimagines daily layering through a softer, lighter, freer point of view." },
  { title: ["Less noise.", "More shape."], text: "A relaxed, oversized silhouette with a dropped shoulder, so the garment sets its own line.", crop: "62% 6%" },
  { title: ["Less effort.", "More motion."], text: "One layer for wherever you are going, made to move when you do.", crop: "80% 45%" },
];

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const section = root.current!;
      section.classList.add("is-pinned");
      const texts = gsap.utils.toArray<HTMLElement>(".ph-text", section);
      const visuals = gsap.utils.toArray<HTMLElement>(".ph-visual", section);
      const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      for (let i = 1; i < PANELS.length; i++) {
        const at = i - 0.6;
        timeline
          .to(texts[i - 1], { autoAlpha: 0, y: -60, duration: 0.25 }, at)
          .fromTo(texts[i], { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.2)
          .fromTo(visuals[i], { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5 }, at);
        const image = visuals[i].querySelector("img");
        if (image) timeline.fromTo(image, { scale: 2.2 }, { scale: 1.7, duration: 0.8 }, at);
      }
      timeline.to({}, { duration: 0.4 });
      return () => section.classList.remove("is-pinned");
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="philosophy" id="philosophy" aria-label="The philosophy">
      <div className="ph-stage section-container">
        <div className="ph-texts">
          {PANELS.map((panel, i) => (
            <div className="ph-text" key={panel.title[0]}>
              <p className="overline">The philosophy · 0{i + 1}</p>
              <h2>{panel.title[0]}<br /><em>{panel.title[1]}</em></h2>
              <p>{panel.text}</p>
              <Link href="#collection" className="story-action">Discover the collection <ArrowRight size={18} /></Link>
            </div>
          ))}
        </div>
        <div className="ph-visuals">
          {PANELS.map((panel) => (
            <div className="ph-visual" key={panel.title[0]}>
              {panel.crop ? (
                <div className="ph-photo"><Image src={HOODIE_IMAGE} alt="Orbit Hoodie detail" fill sizes="(max-width: 900px) 90vw, 40vw" style={{ objectPosition: panel.crop, transformOrigin: panel.crop }} /></div>
              ) : <FabricTag />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
