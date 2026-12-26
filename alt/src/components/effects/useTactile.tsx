"use client";

import { Component, useSyncExternalStore, type ReactNode } from "react";

const QUERIES = ["(prefers-reduced-motion: reduce)", "(hover: hover) and (pointer: fine)"];

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/** NEXT_PUBLIC_FORCE_EFFECTS: "1" skips the pointer check, "0" turns every effect off. */
const force = process.env.NEXT_PUBLIC_FORCE_EFFECTS;

function htmlInCanvas() {
  return "drawElementImage" in CanvasRenderingContext2D.prototype && !/Android/i.test(navigator.userAgent);
}

function allowed(needs: "motion" | "pointer" | "capture") {
  if (force === "0" || window.matchMedia(QUERIES[0]).matches) return false;
  if (needs === "motion") return true;
  if (!htmlInCanvas()) return false;
  return force === "1" || window.matchMedia(QUERIES[1]).matches;
}

/**
 * motion: any browser, unless reduced motion is on.
 * capture: additionally needs html-in-canvas and a fine pointer.
 */
export function useTactile(needs: "motion" | "pointer" | "capture") {
  return useSyncExternalStore(subscribe, () => allowed(needs), () => false);
}

export class EffectBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
