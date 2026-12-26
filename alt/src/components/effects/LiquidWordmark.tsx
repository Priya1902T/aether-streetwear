"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { EffectBoundary, useTactile } from "./useTactile";

const Liquid = dynamic(() => import("@/components/canvasui/Liquid"), { ssr: false });

export default function LiquidWordmark() {
  // The home page keeps to its single 3D canvas.
  const home = usePathname() === "/";
  const enabled = useTactile("motion") && !home;
  const text = <div className="wordmark" aria-hidden="true">FLOATING GARMENT<span>®</span></div>;
  if (!enabled) return text;
  return (
    <EffectBoundary fallback={text}>
      {/* Trail colour is --acid. */}
      <Liquid className="wordmark-liquid" color={[0.725, 0.929, 0.153]}>{text}</Liquid>
    </EffectBoundary>
  );
}
