"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { HOODIE_IMAGE, products } from "@/data/products";

const COLORS = products[0].colorways;
const ASPECT = 652 / 766;
const { damp, lerp, clamp, smoothstep } = THREE.MathUtils;

/**
 * Camera script, one entry per chapter. x/y: where the focus point sits (fraction of half the view).
 * h: garment height as a fraction of the view. fx/fy: focus point on the garment (-0.5..0.5).
 */
type Pose = { x: number; y: number; h: number; fx: number; fy: number; ry: number; rz: number };
const DESKTOP: Pose[] = [
  { x: 0.22, y: -0.07, h: 0.8, fx: 0, fy: 0, ry: -0.3, rz: 0 },
  { x: -0.4, y: 0.02, h: 1.75, fx: 0.12, fy: 0.33, ry: 0.42, rz: -0.03 },
  { x: 0.4, y: 0, h: 2.0, fx: 0.13, fy: 0.08, ry: -0.36, rz: 0.04 },
  { x: -0.3, y: 0, h: 0.82, fx: 0, fy: 0, ry: 0.5, rz: 0 },
];
const MOBILE: Pose[] = DESKTOP.map((p, i) => ({ ...p, x: 0, y: 0.3, h: i === 1 || i === 2 ? 0.85 : 0.47, ry: p.ry * 0.7 }));

/** A plane puffed out from the photo's silhouette, so turning it reads as volume. */
function inflate(image: HTMLImageElement, columns: number) {
  const rows = Math.round(columns / ASPECT);
  const canvas = document.createElement("canvas");
  canvas.width = columns + 1;
  canvas.height = rows + 1;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const w = canvas.width, h = canvas.height;
  const distance = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) distance[i] = data[i * 4 + 3] > 127 ? 1e4 : 0;
  // Two-pass chamfer distance to the silhouette edge.
  const relax = (i: number, x: number, y: number, cost: number) => {
    const v = x < 0 || y < 0 || x >= w || y >= h ? 0 : distance[y * w + x];
    if (v + cost < distance[i]) distance[i] = v + cost;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; relax(i, x - 1, y, 1); relax(i, x, y - 1, 1); relax(i, x - 1, y - 1, 1.41); relax(i, x + 1, y - 1, 1.41); }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; relax(i, x + 1, y, 1); relax(i, x, y + 1, 1); relax(i, x + 1, y + 1, 1.41); relax(i, x - 1, y + 1, 1.41); }

  // Soften the field so the edge of the volume does not facet.
  const scratch = new Float32Array(w * h);
  for (let pass = 0; pass < 3; pass++) {
    scratch.set(distance);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      distance[i] = (scratch[i] * 2 + scratch[i - 1] + scratch[i + 1] + scratch[i - w] + scratch[i + w]) / 6;
    }
  }

  const geometry = new THREE.PlaneGeometry(ASPECT, 1, columns, rows);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const radius = columns * 0.17;
  for (let i = 0; i < position.count; i++) {
    const d = Math.min(distance[i], radius) / radius;
    const light = (data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2]) / 765;
    position.setZ(i, Math.sqrt(d * (2 - d)) * 0.15 + light * d * 0.05);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  varying vec2 vUv;
  varying vec3 vNormalV;
  void main() {
    vUv = uv;
    vec3 p = position;
    float hang = 1.0 - smoothstep(0.1, 0.9, uv.y);
    p.z *= 1.0 + sin(uTime * 1.1) * 0.06;                 // breathing
    p.x += sin(uTime * 1.3 + uv.y * 6.0) * uWind * hang * 0.25;
    p.z += sin(uTime * 1.7 + uv.x * 8.0 + uv.y * 4.0) * uWind * hang;
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec3 uTintA;
  uniform vec3 uTintB;
  uniform float uMixA;
  uniform float uMixB;
  uniform float uWipe;
  varying vec2 vUv;
  varying vec3 vNormalV;

  vec3 recolor(vec3 base, vec3 tint, float amount) {
    float light = pow(dot(base, vec3(0.2126, 0.7152, 0.0722)), 0.4545);
    // Keep the photographed lime lining, piping and star.
    float lime = smoothstep(0.04, 0.16, base.g - base.r) * smoothstep(0.08, 0.25, base.g);
    vec3 dyed = tint * (0.22 + 3.2 * light) + vec3(pow(light, 3.0) * 0.2);
    return mix(base, mix(dyed, base, lime), amount);
  }

  void main() {
    vec4 texel = texture2D(uTexture, vUv);
    if (texel.a < 0.3) discard;
    float swept = 1.0 - smoothstep(uWipe * 1.3 - 0.2, uWipe * 1.3, vUv.y);
    vec3 color = mix(recolor(texel.rgb, uTintA, uMixA), recolor(texel.rgb, uTintB, uMixB), swept);
    vec3 n = normalize(vNormalV);
    color *= 0.78 + 0.34 * max(dot(n, normalize(vec3(-0.5, 0.4, 0.75))), 0.0);
    color += vec3(0.82, 0.76, 0.66) * pow(1.0 - clamp(n.z, 0.0, 1.0), 2.5) * 0.1 * smoothstep(0.85, 1.0, texel.a);   // ivory rim
    gl_FragColor = vec4(color, smoothstep(0.3, 0.95, texel.a));
    #include <colorspace_fragment>
  }
`;

const tintOf = (index: number) => ({ color: new THREE.Color(COLORS[index].hex), mix: index === 0 ? 0 : 0.95 });

type Props = { progress: MutableRefObject<number>; color: MutableRefObject<number> };

function Hoodie({ progress, color, mobile }: Props & { mobile: boolean }) {
  const texture = useLoader(THREE.TextureLoader, HOODIE_IMAGE);
  const { size, gl } = useThree();
  const mesh = useRef<THREE.Mesh>(null);
  const smooth = useRef(progress.current);
  const shown = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(() => inflate(texture.image as HTMLImageElement, mobile ? 140 : 200), [texture, mobile]);
  const uniforms = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    texture.needsUpdate = true;
    return {
      uTexture: { value: texture }, uTime: { value: 0 }, uWind: { value: 0.008 },
      uTintA: { value: new THREE.Color() }, uMixA: { value: 0 }, uTintB: { value: new THREE.Color() }, uMixB: { value: 0 }, uWipe: { value: 1 },
    };
  }, [texture, gl]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    if (mobile) return;
    const move = (e: PointerEvent) => { pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mobile]);

  useFrame(({ camera, clock }, rawDelta) => {
    const m = mesh.current!;
    const delta = Math.min(rawDelta, 0.05);
    const time = clock.elapsedTime;
    const before = smooth.current;
    smooth.current = damp(before, progress.current, 5, delta);

    const poses = size.width <= 900 ? MOBILE : DESKTOP;
    const at = clamp(smooth.current * (poses.length - 1), 0, poses.length - 1);
    const i = Math.min(Math.floor(at), poses.length - 2);
    const t = smoothstep(at - i, 0.12, 0.88); // dwell on each chapter
    const a = poses[i], b = poses[i + 1];
    const mix = (key: keyof Pose) => lerp(a[key], b[key], t);

    const viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2));
    const viewW = (viewH * size.width) / size.height;
    const scale = mix("h") * viewH;
    const ry = mix("ry") + Math.sin(time * 0.5) * 0.08 + pointer.current.x * 0.22;
    m.rotation.set(pointer.current.y * 0.1, ry, mix("rz"));
    m.scale.setScalar(scale);
    const focus = new THREE.Vector3(mix("fx") * scale, mix("fy") * scale, 0.1 * scale).applyEuler(m.rotation);
    m.position.set((mix("x") * viewW) / 2 - focus.x, (mix("y") * viewH) / 2 - focus.y + Math.sin(time * 0.9) * 0.03, -focus.z);

    const u = m.material as THREE.ShaderMaterial;
    u.uniforms.uTime.value = time;
    u.uniforms.uWind.value = damp(u.uniforms.uWind.value, 0.008 + Math.min(Math.abs(smooth.current - before) / Math.max(delta, 0.001), 0.6) * 0.06, 4, delta);
    if (color.current !== shown.current) {
      if (u.uniforms.uWipe.value > 0.5) { u.uniforms.uTintA.value.copy(u.uniforms.uTintB.value); u.uniforms.uMixA.value = u.uniforms.uMixB.value; }
      const tint = tintOf(color.current);
      u.uniforms.uTintB.value.copy(tint.color);
      u.uniforms.uMixB.value = tint.mix;
      u.uniforms.uWipe.value = 0;
      shown.current = color.current;
    }
    u.uniforms.uWipe.value = Math.min(1, u.uniforms.uWipe.value + delta / 0.6);
  });

  return (
    <mesh ref={mesh} geometry={geometry}>
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function HoodieCanvas({ onReady, onFail, ...props }: Props & { onReady: () => void; onFail: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [mobile] = useState(() => window.matchMedia("(max-width: 900px), (pointer: coarse)").matches);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className="hoodie-canvas" aria-hidden="true">
      <Canvas
        flat
        frameloop={visible ? "always" : "never"}
        dpr={[1, mobile ? 1.5 : 1.75]}
        camera={{ fov: 35, position: [0, 0, 5] }}
        onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
      >
        <Suspense fallback={null}>
          <Hoodie {...props} mobile={mobile} />
          <Ready onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}
