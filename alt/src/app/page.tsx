"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Feather,
  Infinity as InfinityIcon,
  Layers3,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { COLORWAYS } from "@/components/GarmentStage";
import { Liquid } from "@/components/canvasui/Liquid";

const GarmentStage = dynamic(() => import("@/components/GarmentStage"), { ssr: false });

type CartLine = { colorIndex: number; quantity: number };

export default function HomePage() {
  const [colorIndex, setColorIndex] = useState(0);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(0);
  const [toast, setToast] = useState("");
  const lenisRef = useRef<import("lenis").default | null>(null);
  const scrollProgress = useRef(0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    let cleanup = () => {};
    let disposed = false;
    const initialize = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.86 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const tween = gsap.to(".hero-heading", {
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
      const captions = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const revealTweens = captions.map((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        ),
      );
      cleanup = () => {
        tween.kill();
        revealTweens.forEach((animation) => animation.kill());
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    };
    void initialize();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const scrollTo = useCallback((target: string) => {
    setMobileMenuOpen(false);
    if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: 0 });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const addToCart = useCallback((selectedColor = colorIndex) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.colorIndex === selectedColor);
      if (existing) return previous.map((item) => item.colorIndex === selectedColor ? { ...item, quantity: item.quantity + 1 } : item);
      return [...previous, { colorIndex: selectedColor, quantity: 1 }];
    });
    setToast(`${COLORWAYS[selectedColor].name} Orbit Hoodie added to bag`);
    window.setTimeout(() => setToast(""), 2800);
  }, [colorIndex]);

  const updateQuantity = useCallback((selectedColor: number, by: number) => {
    setCart((previous) => previous
      .map((item) => item.colorIndex === selectedColor ? { ...item, quantity: item.quantity + by } : item)
      .filter((item) => item.quantity > 0));
  }, []);

  return (
    <main>
      <section className="hero" id="top" aria-label="Floating Garment new collection">
        <div className="hero-grain" aria-hidden="true" />
        <div className="background-sweep" aria-hidden="true" />

        <header className="site-header">
          <button type="button" className="brand-mark" onClick={() => scrollTo("#top")} aria-label="Floating Garment home">
            <span>FLOATING</span>
            <span>GARMENT<span className="brand-registered">®</span></span>
          </button>
          <nav className={`main-nav ${mobileMenuOpen ? "menu-open" : ""}`} aria-label="Main navigation">
            <button type="button" onClick={() => scrollTo("#collection")}>Shop</button>
            <button type="button" onClick={() => scrollTo("#story")}>Story</button>
            <span className="nav-divider" aria-hidden="true" />
            <button type="button" className="cart-trigger" onClick={() => { setCartOpen(true); setMobileMenuOpen(false); }}>
              <span>Cart ({cartCount})</span>
              <ShoppingBag strokeWidth={1.4} size={27} aria-hidden="true" />
            </button>
          </nav>
          <button type="button" className="mobile-menu-button" onClick={() => setMobileMenuOpen((isOpen) => !isOpen)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}>
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </header>

        <h1 className="hero-heading">Floating <span>Garment</span></h1>
        <p className="hero-category overline">Hoodies <span>/</span> Shrugs <span>/</span> Layering essentials</p>

        <svg className="orbit-graphic" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <ellipse cx="815" cy="506" rx="414" ry="138" transform="rotate(14 815 506)" />
          <ellipse className="orbit-secondary" cx="810" cy="366" rx="376" ry="325" transform="rotate(-49 810 366)" />
          <circle className="orbit-pearl" cx="474" cy="359" r="7.2" />
          <circle className="orbit-pearl" cx="1175" cy="669" r="7.8" />
        </svg>

        <GarmentStage colorIndex={colorIndex} scrollProgress={scrollProgress} />

        <div className="slide-index" aria-label="Section progress">
          {["01", "02", "03", "04"].map((item, index) => (
            <button
              type="button"
              key={item}
              className={activePanel === index ? "is-active" : ""}
              onClick={() => index === 0 ? scrollTo("#top") : scrollTo(index === 1 ? "#collection" : "#story")}
              aria-label={`Go to section ${item}`}
            >
              {item}
            </button>
          ))}
          <span className="slide-index-track" />
        </div>

        <div className="hero-intro">
          <p className="overline intro-eyebrow">New collection</p>
          <h2>Weightless<br />Comfort.</h2>
          <p className="intro-description overline">Premium hoodies &amp; shrugs<br />that move with you.</p>
          <button type="button" className="explore-button" onClick={() => scrollTo("#collection")}>
            <span>Explore collection</span>
            <span className="explore-button-icon"><ArrowRight size={24} strokeWidth={1.5} /></span>
          </button>
        </div>

        <div className="product-intro">
          <div className="product-eyebrow"><span className="overline">Signature hoodie</span><span className="eyebrow-rule" /></div>
          <h2>Orbit Hoodie</h2>
          <p className="product-description">A modern essential crafted for<br />all-day comfort, structure and style.</p>
          <fieldset className="color-picker">
            <legend className="overline">Colour</legend>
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
          <div className="product-qualities">
            <div><Feather size={29} strokeWidth={1.15} /><span>Ultra<br />soft</span></div>
            <div><Layers3 size={29} strokeWidth={1.15} /><span>Premium<br />fabric</span></div>
            <div><InfinityIcon size={32} strokeWidth={1.15} /><span>Everyday<br />wear</span></div>
          </div>
        </div>

        <button type="button" className="scroll-cue" onClick={() => scrollTo("#collection")}>
          <span className="scroll-line" />
          <span className="scroll-cue-center"><span className="overline">Scroll to explore</span><ArrowDown size={23} strokeWidth={1.2} /></span>
          <span className="scroll-line" />
        </button>
      </section>

      <section className="collection" id="collection">
        <div className="section-container">
          <div className="collection-top" data-reveal>
            <p className="overline">01 / The collection</p>
            <div className="collection-header-row">
              <h2>Made to <em>move.</em></h2>
              <p>Meet the everyday essential that refuses to feel ordinary. Thoughtful details. Uncompromising comfort.</p>
            </div>
          </div>
          <div className="collection-grid">
            {[0, 1, 3].map((index, i) => (
              <article className={`collection-card collection-card-${i + 1}`} data-reveal key={index}>
                <div className="collection-product-image">
                  <span className="card-corner overline">0{i + 1} / 03</span>
                  <img src="/assets/orbit-hoodie.png" alt={`Orbit Hoodie — ${COLORWAYS[index].name} colourway`} className={`card-hoodie card-hoodie-${index}`} />
                  <button type="button" className="card-add-button" onClick={() => addToCart(index)} aria-label={`Add ${COLORWAYS[index].name} Orbit Hoodie to bag`}><Plus size={19} /></button>
                </div>
                <div className="card-information">
                  <div><h3>Orbit Hoodie</h3><p>{COLORWAYS[index].name} / Signature edition</p></div>
                  <span className="item-number">FG—0{i + 1}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="collection-note">Designed for the space between going somewhere and being everywhere.</p>
        </div>
      </section>

      {/* Trail colour is --acid. */}
      <Liquid className="story-liquid" color={[0.725, 0.929, 0.153]}>
        <section className="story" id="story">
          <div className="story-orbit" aria-hidden="true" />
          <div className="section-container story-content" data-reveal>
            <p className="overline">02 / The philosophy</p>
            <h2>Less weight.<br /><em>More feeling.</em></h2>
            <div className="story-bottom">
              <p>Nothing unnecessary. Everything considered. Floating Garment reimagines daily layering through a softer, lighter, freer point of view.</p>
              <button type="button" className="story-action" onClick={() => scrollTo("#collection")}>Discover the collection <ArrowRight size={22} /></button>
            </div>
          </div>
        </section>
      </Liquid>

      <footer className="footer">
        <button type="button" className="footer-brand" onClick={() => scrollTo("#top")}>FLOATING<br />GARMENT®</button>
        <p>Made for wherever you&apos;re going.</p>
        <button type="button" onClick={() => scrollTo("#top")}>Back to top <ArrowLeft size={16} className="back-top-arrow" /></button>
      </footer>

      {toast && <div className="toast" role="status"><Check size={17} />{toast}<button type="button" aria-label="View bag" onClick={() => { setCartOpen(true); setToast(""); }}>View bag <ArrowRight size={14} /></button></div>}

      {cartOpen && (
        <div className="cart-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-drawer-top"><div><p className="overline">Your selection</p><h2 id="cart-title">Shopping bag ({cartCount})</h2></div><button type="button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X size={25} /></button></div>
            {cart.length === 0 ? (
              <div className="empty-bag"><ShoppingBag size={53} strokeWidth={1} /><h3>Your bag is floating.</h3><p>Find your next everyday essential.</p><button type="button" onClick={() => { setCartOpen(false); scrollTo("#collection"); }}>Explore the collection <ArrowRight size={19} /></button></div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.colorIndex}>
                    <div className="cart-item-image"><img src="/assets/orbit-hoodie.png" alt="Orbit Hoodie" /></div>
                    <div className="cart-item-details"><h3>Orbit Hoodie</h3><p>{COLORWAYS[item.colorIndex].name} / Signature edition</p><div className="qty-controls"><button type="button" onClick={() => updateQuantity(item.colorIndex, -1)} aria-label="Remove one"><Minus size={15} /></button><span>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.colorIndex, 1)} aria-label="Add one"><Plus size={15} /></button></div></div>
                  </div>
                ))}
              </div>
            )}
            <div className="cart-drawer-foot"><p>Concept storefront — checkout and pricing require a commerce backend.</p><button type="button" onClick={() => setCartOpen(false)}>Continue exploring <ArrowRight size={20} /></button></div>
          </aside>
        </div>
      )}
    </main>
  );
}
