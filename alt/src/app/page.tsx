"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Feather, Infinity as InfinityIcon, Layers3 } from "lucide-react";
import { COLORWAYS } from "@/components/GarmentStage";
import FabricTag from "@/components/effects/FabricTag";
import TexturedBand from "@/components/effects/TexturedBand";
import ProductCard from "@/components/ProductCard";
import { FEATURED_COLORS, products } from "@/data/products";

const GarmentStage = dynamic(() => import("@/components/GarmentStage"), { ssr: false });

const CRAFT = [
  ["01 / Weight", "A relaxed drape that is made to move with you."],
  ["02 / Structure", "A roomy hood, dropped shoulder and clean sleeve piping."],
  ["03 / Care", "Full care guidance will arrive with final fabric specifications."],
];

export default function HomePage() {
  const [colorIndex, setColorIndex] = useState(0);
  const [activePanel, setActivePanel] = useState(0);
  const scrollProgress = useRef(0);
  const product = products[0];
  const color = product.colorways[colorIndex];
  const href = `/product/${product.slug}?color=${color.id}`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to(".hero-heading", {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            scrollProgress.current = self.progress;
            setActivePanel(Math.min(3, Math.floor(self.progress * 4)));
          },
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { opacity: 0, y: 42, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
      );
    });
    return () => context.revert();
  }, []);

  return (
    <main>
      <section className="hero" id="top" aria-label="Floating Garment new collection">
        <div className="hero-grain" aria-hidden="true" />
        <div className="background-sweep" aria-hidden="true" />

        <h1 className="hero-heading">Floating <span>Garment</span></h1>
        <p className="hero-category overline">Hoodies <span>/</span> Shrugs <span>/</span> Layering essentials</p>

        <svg className="orbit-graphic" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <ellipse cx="815" cy="506" rx="414" ry="138" transform="rotate(14 815 506)" />
          <ellipse className="orbit-secondary" cx="810" cy="366" rx="376" ry="325" transform="rotate(-49 810 366)" />
          <circle className="orbit-pearl" cx="474" cy="359" r="7.2" />
          <circle className="orbit-pearl" cx="1175" cy="669" r="7.8" />
        </svg>

        <GarmentStage colorIndex={colorIndex} scrollProgress={scrollProgress} />
        <Link href={href} className="hero-garment-link" aria-label={`View Orbit Hoodie in ${color.name}`} />

        <div className="slide-index">
          {([["01", "#top", "Top"], ["02", "#collection", "Collection"], ["03", "#philosophy", "Philosophy"], ["04", "#fabric", "Fabric"]] as const).map(([item, target, label], index) => (
            <a href={target} key={item} className={activePanel === index ? "is-active" : ""} aria-label={label}>{item}</a>
          ))}
          <span className="slide-index-track" />
        </div>

        <div className="hero-intro">
          <p className="overline intro-eyebrow">New collection</p>
          <h2>Weightless<br />Comfort.</h2>
          <p className="intro-description overline">Premium hoodies &amp; shrugs<br />that move with you.</p>
          <Link href="#collection" className="explore-button">
            <span>Explore collection</span>
            <span className="explore-button-icon"><ArrowRight size={24} strokeWidth={1.5} /></span>
          </Link>
        </div>

        <div className="product-intro">
          <div className="product-eyebrow"><span className="overline">Signature hoodie</span><span className="eyebrow-rule" /></div>
          <h2><Link href={href}>Orbit Hoodie</Link></h2>
          <p className="product-description">A modern essential crafted for <br />all-day comfort, structure and style.</p>
          <fieldset className="color-picker">
            <legend className="overline">Colour: {color.name}</legend>
            <div className="swatch-row">
              {COLORWAYS.map((color, index) => (
                <button
                  type="button"
                  className={`color-swatch ${colorIndex === index ? "selected" : ""}`}
                  style={{ "--swatch": color.hex } as React.CSSProperties}
                  key={color.name}
                  onClick={() => setColorIndex(index)}
                  aria-label={`Select ${color.name} color`}
                  aria-pressed={colorIndex === index}
                  title={color.name}
                />
              ))}
            </div>
          </fieldset>
          <Link href={href} className="text-button">View Orbit Hoodie →</Link>
          <div className="product-qualities">
            <div><Feather size={29} strokeWidth={1.15} /><span>Ultra<br />soft</span></div>
            <div><Layers3 size={29} strokeWidth={1.15} /><span>Premium<br />fabric</span></div>
            <div><InfinityIcon size={32} strokeWidth={1.15} /><span>Everyday<br />wear</span></div>
          </div>
        </div>

        <a href="#collection" className="scroll-cue">
          <span className="scroll-line" />
          <span className="scroll-cue-center"><span className="overline">Scroll to explore</span><ArrowDown size={23} strokeWidth={1.2} /></span>
          <span className="scroll-line" />
        </a>
      </section>

      <section className="collection" id="collection">
        <div className="section-container">
          <div className="collection-top" data-reveal>
            <p className="overline">01 / The collection</p>
            <div className="collection-header-row">
              <h2>Made to <em>move.</em></h2>
              <p>The Signature Capsule · Three colourways of the Orbit Hoodie.</p>
            </div>
          </div>
          <div className="collection-grid">
            {FEATURED_COLORS.map((id, i) => <ProductCard key={id} product={product} colorId={id} index={i} />)}
          </div>
          <p className="collection-note">Designed for the space between going somewhere and being everywhere.</p>
        </div>
      </section>

      <section className="story" id="philosophy">
        <div className="story-orbit" aria-hidden="true" />
        <div className="section-container story-content">
          <div className="story-copy" data-reveal>
            <p className="overline">02 / The philosophy</p>
            <h2>Less weight.<br /><em>More feeling.</em></h2>
            <p>Nothing unnecessary. Everything considered. Floating Garment reimagines daily layering through a softer, lighter, freer point of view.</p>
            <Link href="#collection" className="story-action">Discover the collection <ArrowRight size={22} /></Link>
          </div>
          <FabricTag />
        </div>
      </section>

      <section className="craft" id="fabric" aria-labelledby="craft-title">
        <TexturedBand preset="linen">
          <div className="section-container">
            <h2 id="craft-title" className="sr-only">Fabric and craft</h2>
            <div className="craft-grid">
              {CRAFT.map(([title, text]) => <div key={title}><h3 className="overline">{title}</h3><p>{text}</p></div>)}
            </div>
          </div>
        </TexturedBand>
      </section>
    </main>
  );
}
