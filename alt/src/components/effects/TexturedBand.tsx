"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { EffectBoundary, useTactile } from "./useTactile";

const Canvas = dynamic(() => import("@/components/canvasui/Canvas"), { ssr: false });

/** A woven sheet behind ordinary HTML. The content is never captured into the canvas. */
export default function TexturedBand({ children, preset }: { children: ReactNode; preset: "linen" | "raw" }) {
  const enabled = useTactile("motion");
  return (
    <div className="textured">
      {enabled && (
        <div className="textured-sheet" aria-hidden="true">
          <EffectBoundary fallback={null}>
            <Canvas preset={preset} layer="background" color="#e6e0d8" weave={0.6} slub={0.35} roughness={0.12} interactive={false} style={{ width: "100%", height: "100%" }} />
          </EffectBoundary>
        </div>
      )}
      {children}
    </div>
  );
}
