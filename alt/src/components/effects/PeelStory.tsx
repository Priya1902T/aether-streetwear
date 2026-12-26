"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { HOODIE_IMAGE } from "@/data/products";
import { EffectBoundary, useTactile } from "./useTactile";

const Peel = dynamic(() => import("@/components/canvasui/Peel"), { ssr: false });

function Outer() {
  return (
    <div className="peel-panel is-outer">
      <div className="peel-image"><Image src={HOODIE_IMAGE} alt="Orbit Hoodie outer silhouette" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
      <p className="overline">Outer silhouette</p>
    </div>
  );
}

function Inside() {
  return (
    <div className="peel-panel is-inside">
      <div className="peel-image is-crop"><Image src={HOODIE_IMAGE} alt="Close crop of the hood and its lime lining" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
      <ul>
        <li><b>01</b> Contrast lime hood lining</li>
        <li><b>02</b> Drawcord with metal tips</li>
        <li><b>03</b> Seam close-ups coming soon</li>
      </ul>
    </div>
  );
}

export default function PeelStory() {
  const enabled = useTactile("capture");
  const [inside, setInside] = useState(false);
  const toggle = (
    <div>
      <div className="segmented" role="group" aria-label="Garment view">
        <button type="button" aria-pressed={!inside} onClick={() => setInside(false)}>Outer silhouette</button>
        <button type="button" aria-pressed={inside} onClick={() => setInside(true)}>Inside construction</button>
      </div>
      <div className="peel-stage">{inside ? <Inside /> : <Outer />}</div>
    </div>
  );
  if (!enabled) return toggle;
  return (
    <EffectBoundary fallback={toggle}>
      <p className="peel-hint">Move to the left edge to peel back the layer.</p>
      <Peel className="peel-stage" side="left" mode="hover" reveal={340} curl={220} shade={0.35} under={<Inside />}>
        <Outer />
      </Peel>
      {/* The hidden layer has to be reachable without a pointer. */}
      <details className="peel-alt"><summary>Show inside construction</summary><div className="peel-stage"><Inside /></div></details>
    </EffectBoundary>
  );
}
