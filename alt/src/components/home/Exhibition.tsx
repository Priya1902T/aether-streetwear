"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { EffectBoundary } from "@/components/effects/useTactile";
import { HOODIE_IMAGE, products } from "@/data/products";

const HoodieCanvas = dynamic(() => import("@/components/three/HoodieCanvas"), { ssr: false });
const CHAPTERS = 4;

export default function Exhibition() {
  const product = products[0];
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const colorRef = useRef(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(0); // colour suggested by scroll in the last chapter
  const [mode, setMode] = useState<"flat" | "3d">("flat");
  const [ready, setReady] = useState(false);
  const index = chosen ?? scrolled;
  const color = product.colorways[index];
  const href = `/product/${product.slug}?color=${color.id}`;
  colorRef.current = index;

  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setMode("flat"), []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && document.createElement("canvas").getContext("webgl2")) setMode("3d");
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".ex-panel", root.current);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6,
          onUpdate: (self) => {
            progress.current = self.progress;
            const last = (self.progress - 0.78) / 0.22;
            setScrolled(last < 0 ? 0 : Math.min(product.colorways.length - 1, Math.floor(last * product.colorways.length)));
          },
        },
      });
      // One unit per chapter change, matching the camera script.
      panels.forEach((panel, i) => {
        const lines = panel.querySelectorAll(".mask>span");
        if (i > 0) {
          timeline.fromTo(panel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22 }, i - 0.42)
            .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.3, stagger: 0.04 }, i - 0.42);
        }
        if (i < CHAPTERS - 1) timeline.to(panel, { autoAlpha: 0, y: -50, duration: 0.22 }, i + 0.3);
      });
      timeline.to({}, { duration: 0.01 }, CHAPTERS - 1.01);
    });
    return () => media.revert();
  }, [product.colorways.length]);

  const swatches = (
    <div className="swatch-row" role="group" aria-label="Colour">
      {product.colorways.map((c, i) => (
        <button type="button" key={c.id} className={`color-swatch ${i === index ? "selected" : ""}`} style={{ "--swatch": c.hex } as React.CSSProperties} aria-label={c.name} aria-pressed={i === index} onClick={() => setChosen(i)} />
      ))}
    </div>
  );

  return (
    <section ref={root} className={`exhibition ${mode === "3d" && ready ? "is-3d" : ""}`} id="top" aria-label="The Orbit Hoodie">
      <div className="ex-stage">
        <p className="ex-giant" aria-hidden="true">Floating<em>Garment</em></p>
        <div className="ex-glow" aria-hidden="true" />
        <div className="ex-still">
          <Image src={HOODIE_IMAGE} alt={`Orbit Hoodie in ${color.name}`} fill priority sizes="(max-width: 900px) 90vw, 50vw" style={{ filter: color.filter }} />
        </div>
        {mode === "3d" && (
          <EffectBoundary fallback={null}>
            <HoodieCanvas progress={progress} color={colorRef} onReady={onReady} onFail={onFail} />
          </EffectBoundary>
        )}

        <div className="ex-panel ex-arrival">
          <p className="overline">New collection</p>
          <h1><span className="mask"><span>Weightless</span></span><span className="mask"><span><em>comfort.</em></span></span></h1>
          <p>Premium hoodies and shrugs that move with you.</p>
          <Link href="#collection" className="explore-button"><span>Explore collection</span><span className="explore-button-icon"><ArrowRight size={20} /></span></Link>
        </div>

        <div className="ex-panel is-right">
          <p className="overline">01 — The hood</p>
          <h2><span className="mask"><span>Room to</span></span><span className="mask"><span><em>disappear.</em></span></span></h2>
          <p>A roomy hood with a contrast lime lining and metal-tipped drawcords.</p>
        </div>

        <div className="ex-panel">
          <p className="overline">02 — The line</p>
          <h2><span className="mask"><span>Every line,</span></span><span className="mask"><span><em>considered.</em></span></span></h2>
          <p>Lime piping down the sleeve and a single star at the chest.</p>
        </div>

        <div className="ex-panel is-right">
          <p className="overline">03 — Colour · {color.name}{color.photographed ? "" : " (digital preview)"}</p>
          <h2><span className="mask"><span>Orbit</span></span><span className="mask"><span><em>Hoodie</em></span></span></h2>
          {swatches}
          <Link href={href} className="story-action">View the Orbit Hoodie <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
