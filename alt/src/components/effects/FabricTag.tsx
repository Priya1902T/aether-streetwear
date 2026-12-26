"use client";

import dynamic from "next/dynamic";
import { EffectBoundary, useTactile } from "./useTactile";

const Cloth = dynamic(() => import("@/components/canvasui/Cloth"), { ssr: false });

function Tag() {
  return (
    <div className="fabric-tag">
      <p className="overline">Floating Garment®</p>
      <p className="fabric-tag-serif"><em>less weight.</em></p>
      <p className="overline">Weightless comfort</p>
      <div className="fabric-barcode" aria-hidden="true" />
      <p className="overline">Designed for the space between</p>
    </div>
  );
}

export default function FabricTag() {
  const enabled = useTactile("capture");
  const flat = <div className="fabric-stage is-flat"><Tag /></div>;
  if (!enabled) return flat;
  return (
    <EffectBoundary fallback={flat}>
      <figure className="fabric-figure">
        <Cloth className="fabric-stage" pin="corners" wind={0.14} stiffness={0.72} settle={0.4} drag cornerRadius={0} weave={0.35} light={0.5} sheen={0.25} shadow={0.35}>
          <div className="fabric-pad"><Tag /></div>
        </Cloth>
        <figcaption>Interactive fabric study — drag to feel the drape</figcaption>
      </figure>
    </EffectBoundary>
  );
}
