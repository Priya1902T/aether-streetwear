"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { EffectBoundary, useTactile } from "./useTactile";

const Magnify = dynamic(() => import("@/components/canvasui/Magnify"), { ssr: false });

/** Opt-in lens, so it never follows the cursor while someone is just browsing. */
export default function FabricLens({ children }: { children: ReactNode }) {
  const supported = useTactile("capture");
  const [on, setOn] = useState(false);
  return (
    <>
      {supported && on ? (
        <EffectBoundary fallback={children}>
          <Magnify className="lens" hud={0} ring={false} crosshair={false} ticks={false} brackets={false} dot={false} readout={false} aberration={0} haze={0} ripples={false} size={130} zoom={1.8} follow={0.3}>
            {children}
          </Magnify>
        </EffectBoundary>
      ) : children}
      {supported && <button type="button" className="chip" aria-pressed={on} onClick={() => setOn((v) => !v)}>Inspect fabric</button>}
    </>
  );
}
