"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Feather, Infinity as InfinityIcon, Layers3 } from "lucide-react";
import QuickAdd from "@/components/QuickAdd";
import { scrollToElement } from "@/components/SmoothScroll";
import { detectQuality, experience, type Quality } from "@/components/three/store";
import { formatPrice } from "@/config/store";
import { FEATURED_COLORS, getColorway, HOODIE_IMAGE, products } from "@/data/products";

const ExperienceStage = dynamic(() => import("@/components/three/ExperienceStage"), { ssr: false });

const RAIL = [["01", "top", "Arrival"], ["02", "collection", "Collection"], ["03", "philosophy", "Philosophy"], ["04", "fabric", "Lift-off"]];

const CRAFT = [
  ["01 / Weight", "A relaxed drape that is made to move with you."],
  ["02 / Structure", "A roomy hood, dropped shoulder and clean sleeve piping."],
  ["03 / Care", "Full care guidance will arrive with final fabric specifications."],
];

/** A headline line that rises out of a mask. */
const Line = ({ children }: { children: ReactNode }) => <span className="line"><span>{children}</span></span>;

export default function HomePage() {
  const [quality, setQuality] = useState<Quality>("static");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);
  const [active, setActive] = useState("top");
  const story = useRef<HTMLElement>(null);
  const product = products[0];
  const color = product.colorways[colorIndex];
  const href = `/product/${product.slug}?color=${color.id}`;

  useEffect(() => setQuality(detectQuality()), []);
  useEffect(() => { experience.colorIndex = colorIndex; }, [colorIndex]);

  // One timeline drives the 3D story; each anchor element marks a position in keyframes.ts.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = story.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timeline: gsap.core.Timeline | undefined;

    const build = () => {
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      experience.chapter = 0;
      const anchors = Array.from(root.querySelectorAll<HTMLElement>("[data-anchor]"));
      const positions = anchors.map((el, i) => i === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - window.innerHeight / 2);
      timeline = gsap.timeline({ scrollTrigger: { start: 0, end: positions[positions.length - 1], scrub: 1.15 } });
      positions.slice(1).forEach((position, i) => {
        timeline!.to(experience, { chapter: i + 1, duration: Math.max(position - positions[i], 1), ease: "sine.inOut" });
      });
    };

    const context = gsap.context(() => {
      build();
      RAIL.forEach(([, id]) => ScrollTrigger.create({ trigger: `#${id}`, start: "top center", end: "bottom center", onToggle: (self) => self.isActive && setActive(id) }));
      ScrollTrigger.create({ trigger: document.querySelector(".site-footer"), endTrigger: document.body, end: "bottom top", start: "top top", onToggle: (self) => setPaused(self.isActive) });
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el.querySelectorAll(".line>span"), { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        });
      }
    }, root);

    let timer: number;
    const rebuild = () => { window.clearTimeout(timer); timer = window.setTimeout(() => { context.add(build); ScrollTrigger.refresh(); }, 200); };
    const observer = new ResizeObserver(rebuild);
    observer.observe(root);
    document.fonts.ready.then(rebuild);
    return () => { window.clearTimeout(timer); observer.disconnect(); context.revert(); };
  }, []);

  // Desktop only: primary buttons pull slightly towards the pointer.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const cleanups = Array.from(story.current!.querySelectorAll<HTMLElement>("[data-magnetic]")).map((el) => {
      const inner = el.firstElementChild as HTMLElement;
      const x = gsap.quickTo(inner, "x", { duration: 0.35, ease: "power3.out" });
      const y = gsap.quickTo(inner, "y", { duration: 0.35, ease: "power3.out" });
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); x(((e.clientX - r.left) / r.width - 0.5) * 14); y(((e.clientY - r.top) / r.height - 0.5) * 14); };
      const leave = () => { x(0); y(0); };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  const swatches = (
    <fieldset className="color-picker">
      <legend className="overline">Colour: {color.name}</legend>
      <div className="swatch-row">
        {product.colorways.map((c, index) => (
          <button type="button" key={c.id} className={`color-swatch ${colorIndex === index ? "selected" : ""}`} style={{ "--swatch": c.hex } as React.CSSProperties} onClick={() => setColorIndex(index)} aria-label={c.name} aria-pressed={colorIndex === index} title={c.name} />
        ))}
      </div>
    </fieldset>
  );

  /** The flat picture: what shows before 3D is ready, and instead of it when 3D is off. */
  const flat = (filter: string, priority = false) => (
    <div className="flat-garment"><Image src={HOODIE_IMAGE} alt="Orbit Hoodie" fill priority={priority} sizes="(max-width: 900px) 90vw, 45vw" style={{ filter }} /></div>
  );

  return (
    <main ref={story} className={`story-home ${quality !== "static" && ready ? "is-3d" : ""}`}>
      {quality !== "static" && <ExperienceStage quality={quality} paused={paused} onReady={() => setReady(true)} onFail={() => setQuality("static")} />}
      <div className="grain" aria-hidden="true" />

      <nav className="rail" aria-label="Chapters">
        {RAIL.map(([number, id, label]) => (
          <button type="button" key={id} aria-label={label} aria-current={active === id ? "step" : undefined} onClick={() => scrollToElement(document.getElementById(id)!)}>{number}</button>
        ))}
      </nav>

      <section className="chapter arrival" id="top" data-anchor data-reveal>
        <p className="hero-title" aria-hidden="true">Floating <span>Garment</span></p>
        <div className="arrival-copy">
          <p className="overline">New collection</p>
          <h1><Line>Weightless</Line><Line><em>Comfort.</em></Line></h1>
          <p className="overline">Premium hoodies &amp; shrugs that move with you.</p>
          <Link href="#collection" className="explore-button" data-magnetic><span>Explore collection <ArrowRight size={18} /></span></Link>
        </div>
        {flat(color.filter, true)}
        <div className="arrival-swatches">{swatches}</div>
      </section>

      <section className="chapter signature" data-anchor data-reveal aria-labelledby="signature-title">
        <div className="panel is-right">
          <p className="overline">Signature hoodie · {product.styleCode}</p>
          <h2 id="signature-title"><Line>Orbit</Line><Line><em>Hoodie</em></Line></h2>
          <p>{product.description}</p>
          {swatches}
          <ul className="qualities">
            <li><Feather size={26} strokeWidth={1.15} />Ultra soft</li>
            <li><Layers3 size={26} strokeWidth={1.15} />Premium fabric</li>
            <li><InfinityIcon size={28} strokeWidth={1.15} />Everyday wear</li>
          </ul>
          <Link href={href} className="text-button">Explore the Orbit Hoodie →</Link>
        </div>
      </section>

      <div id="collection">
        <header className="chapter-intro section-container" data-reveal>
          <p className="overline">01 / The collection</p>
          <h2 className="page-title"><Line>Made to <em>move.</em></Line></h2>
          <p>The Signature Capsule · Three colourways of the Orbit Hoodie.</p>
        </header>
        {FEATURED_COLORS.map((id, i) => {
          const c = getColorway(product, id);
          const link = `/product/${product.slug}?color=${id}`;
          return (
            <section className="chapter beat" key={id} data-anchor aria-label={`${product.name} in ${c.name}`}>
              {flat(c.filter)}
              <div className={`panel ${i === 1 ? "is-right" : "is-left"}`}>
                <p className="overline">0{i + 1} / 03 · {product.styleCode}</p>
                <h3>{product.name}</h3>
                <p>{c.name}{c.photographed ? "" : " · digital colour preview"}</p>
                <p className="overline">{formatPrice(product.priceInCents)}</p>
                <div className="panel-actions">
                  <Link href={link} className="text-button">View product</Link>
                  <QuickAdd product={product} colorId={id} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="chapter wind" id="philosophy" data-anchor data-reveal>
        {flat(product.colorways[1].filter)}
        <div className="panel is-left is-dark">
          <p className="overline">02 / The philosophy</p>
          <h2><Line>Less weight.</Line><Line><em>More feeling.</em></Line></h2>
          <p>Nothing unnecessary. Everything considered. Floating Garment reimagines daily layering through a softer, lighter, freer point of view.</p>
          <Link href="#collection" className="story-action" data-magnetic><span>Discover the collection <ArrowRight size={20} /></span></Link>
        </div>
      </section>

      <section className="chapter lift" id="fabric" aria-labelledby="craft-title">
        <div className="lift-anchor" data-anchor />
        <div className="section-container">
          <h2 id="craft-title" className="sr-only">Fabric and craft</h2>
          <div className="craft-grid">
            {CRAFT.map(([title, text]) => <div key={title}><h3 className="overline">{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </section>
    </main>
  );
}
