/** Mutable state shared between the DOM and the render loop. Never triggers React renders. */
export const experience = {
  /** Story position: 0 arrival, 1 signature, 2-4 capsule, 5 wind, 6 lift-off. */
  chapter: 0,
  colorIndex: 0,
  pointerX: 0,
  pointerY: 0,
};

export type Quality = "high" | "medium" | "static";

export function detectQuality(): Quality {
  const forced = (window as { __FG_QUALITY?: Quality }).__FG_QUALITY;
  if (process.env.NEXT_PUBLIC_DISABLE_3D === "1") return "static";
  if (forced) return forced;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "static";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  const small = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
  return small || navigator.hardwareConcurrency <= 4 ? "medium" : "high";
}
