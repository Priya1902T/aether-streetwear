"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { HOODIE_IMAGE, products } from "@/data/products";
import { DEPTHS, DESKTOP, MOBILE, VIEW_DISTANCE, type Frame, type Pose } from "./keyframes";
import { dustFragment, dustVertex, garmentFragment, garmentVertex } from "./shaders";
import { experience, type Quality } from "./store";

const ACID = "#b9ed27";
const BONE = new THREE.Color("#ede8e4");
const CHARCOAL = new THREE.Color("#191919");
const COLORS = products[0].colorways;
const STONE = 1;
const CAPSULE = [0, 1, 3]; // Midnight, Stone, Moss
const { damp, lerp, smoothstep, clamp } = THREE.MathUtils;

function frameAt(frames: Frame[], chapter: number): Frame {
  const i = clamp(Math.floor(chapter), 0, frames.length - 2);
  const t = clamp(chapter - i, 0, 1);
  const a = frames[i], b = frames[i + 1];
  const mix = <T extends Record<string, number>>(x: T, y: T) => Object.fromEntries(Object.keys(x).map((k) => [k, lerp(x[k], y[k], t)])) as T;
  return { camZ: lerp(a.camZ, b.camZ, t), hero: mix<Pose>(a.hero, b.hero), wind: lerp(a.wind, b.wind, t), curve: lerp(a.curve, b.curve, t), rings: lerp(a.rings, b.rings, t), dark: lerp(a.dark, b.dark, t) };
}

const tintOf = (index: number) => ({ color: new THREE.Color(COLORS[index].hex), mix: index === 0 ? 0 : 0.95 });

function Scene({ quality, backdrop, onReady }: { quality: Quality; backdrop: RefObject<HTMLDivElement | null>; onReady: () => void }) {
  const texture = useLoader(THREE.TextureLoader, HOODIE_IMAGE);
  const { size, gl } = useThree();
  const high = quality === "high";
  const garments = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useRef<THREE.Group>(null);
  const wind = useRef({ scroll: 0, last: 0, gust: 0 });
  const color = useRef(0);
  const ready = useRef(false);

  const geometry = useMemo(() => new THREE.PlaneGeometry(652 / 766, 1, high ? 80 : 48, high ? 80 : 48), [high]);

  const materials = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    texture.needsUpdate = true;
    return CAPSULE.map((index) => {
      const tint = tintOf(index);
      return new THREE.ShaderMaterial({
        vertexShader: garmentVertex,
        fragmentShader: garmentFragment,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uTexture: { value: texture }, uTime: { value: 0 }, uWind: { value: 0.04 }, uCurve: { value: 0.16 },
          uTintA: { value: tint.color.clone() }, uMixA: { value: tint.mix },
          uTintB: { value: tint.color.clone() }, uMixB: { value: tint.mix },
          uWipe: { value: 1 }, uOpacity: { value: 0 }, uRim: { value: new THREE.Color(ACID) },
        },
      });
    });
  }, [texture, gl]);

  const dust = useMemo(() => {
    const count = high ? 900 : 300;
    const position = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      position.set([(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 8, 3 - Math.random() * 12], i * 3);
      sizes[i] = 0.6 + Math.random() * 1.8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(position, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    const m = new THREE.ShaderMaterial({
      vertexShader: dustVertex, fragmentShader: dustFragment, transparent: true, depthWrite: false,
      uniforms: { uTime: { value: 0 }, uDrift: { value: 0 }, uPixelRatio: { value: gl.getPixelRatio() }, uColor: { value: new THREE.Color("#4a4640") } },
    });
    return new THREE.Points(g, m);
  }, [high, gl]);

  useEffect(() => () => { geometry.dispose(); materials.forEach((m) => m.dispose()); dust.geometry.dispose(); (dust.material as THREE.Material).dispose(); }, [geometry, materials, dust]);

  useFrame(({ camera, clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const time = clock.elapsedTime;
    const frames = size.width <= 900 ? MOBILE : DESKTOP;
    const c = experience.chapter;
    const f = frameAt(frames, c);
    const tan = Math.tan(THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2));
    const viewH = 2 * VIEW_DISTANCE * tan;
    const halfW = (viewH * size.width) / size.height / 2;
    const snap = ready.current ? delta : 100;

    camera.position.z = damp(camera.position.z, f.camZ, 4, snap);

    // Faster scrolling raises the wind, which settles when scrolling stops.
    const w = wind.current;
    const velocity = Math.abs(window.scrollY - w.last) / Math.max(delta, 0.001);
    w.last = window.scrollY;
    w.scroll = damp(w.scroll, Math.min(velocity / 4000, 1), 3, delta);

    // Colour: the hero wears the chosen swatch, Midnight in the capsule, Stone on the dark chapter.
    const wanted = c < 1.5 ? experience.colorIndex : c < 4.5 ? 0 : c < 5.5 ? STONE : experience.colorIndex;
    const hero = materials[0].uniforms;
    if (wanted !== color.current) {
      // Commit whatever is showing before starting the next sweep.
      if (hero.uWipe.value > 0.5) { hero.uTintA.value.copy(hero.uTintB.value); hero.uMixA.value = hero.uMixB.value; }
      const tint = tintOf(wanted);
      hero.uTintB.value.copy(tint.color);
      hero.uMixB.value = tint.mix;
      hero.uWipe.value = 0;
      color.current = wanted;
      w.gust = 0.06;
    }
    hero.uWipe.value = Math.min(1, hero.uWipe.value + delta / 0.6);
    w.gust = damp(w.gust, 0, 3, delta);

    const flying = smoothstep(c, 1.4, 2);
    const leaving = smoothstep(c, 4, 4.7);
    materials.forEach((material, i) => {
      const mesh = garments.current[i];
      if (!mesh) return;
      const u = material.uniforms;
      let target = f.hero;
      let z = 0;
      if (i > 0) {
        // Capsule garments wait in depth, alternating sides on wide screens.
        const side = size.width <= 900 ? 0 : i === 1 ? -0.42 : 0.42;
        target = { x: side, y: frames[2].hero.y, h: frames[2].hero.h, ry: -side * 0.8, rz: 0, o: flying * (1 - leaving) };
        z = DEPTHS[i];
      }
      const scale = target.h * viewH;
      const float = Math.sin(time * 0.8 + i * 2) * 0.025;
      mesh.position.set(
        damp(mesh.position.x, target.x * halfW, 4, snap),
        damp(mesh.position.y, target.y * (viewH / 2) + float, 4, snap),
        z,
      );
      mesh.scale.set(scale, scale, scale * 0.45);
      mesh.rotation.set(
        damp(mesh.rotation.x, -experience.pointerY * 0.07, 3, delta),
        damp(mesh.rotation.y, target.ry + experience.pointerX * 0.16 + Math.sin(time * 0.45 + i) * 0.1, 3, delta),
        target.rz,
      );
      // Fade before a garment reaches the lens, and keep distant ones faint.
      const distance = camera.position.z - z;
      const near = smoothstep(distance, 2.2, 3.6);
      const far = 1 - smoothstep(distance, 5.2, 7.2) * (c > 1.5 ? 0.92 : 0);
      u.uOpacity.value = damp(u.uOpacity.value, target.o * near * far, 8, snap);
      mesh.visible = u.uOpacity.value > 0.005;
      u.uTime.value = time + i;
      u.uWind.value = damp(u.uWind.value, f.wind + w.scroll * 0.09 + (i === 0 ? w.gust : 0), 6, snap);
      u.uCurve.value = damp(u.uCurve.value, f.curve, 6, snap);
    });

    const group = rings.current!;
    const lead = garments.current[0]!;
    group.position.copy(lead.position);
    group.scale.setScalar(lead.scale.y * (1 + (1 - f.rings) * 0.5));
    group.children.forEach((ring, i) => {
      ring.rotation.z = time * (i ? -0.05 : 0.07);
      ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.28 * f.rings;
    });

    const d = dust.material as THREE.ShaderMaterial;
    d.uniforms.uTime.value = time;
    d.uniforms.uDrift.value += delta * (w.scroll * 1.2 + smoothstep(c, 5, 6) * 0.7);
    d.uniforms.uColor.value.set("#4a4640").lerp(BONE, f.dark);
    backdrop.current?.style.setProperty("background-color", `#${BONE.clone().lerp(CHARCOAL, f.dark).getHexString()}`);

    if (!ready.current) { ready.current = true; onReady(); }
  });

  return (
    <>
      {materials.map((material, i) => <mesh key={i} ref={(m) => { garments.current[i] = m; }} geometry={geometry} material={material} />)}
      <group ref={rings}>
        {[[1.25, 0.2], [0.5, -0.75]].map(([tilt, roll], i) => (
          <mesh key={i} rotation={[tilt, roll, 0]}>
            <torusGeometry args={[0.62 - i * 0.08, 0.0012, 4, 128]} />
            <meshBasicMaterial color="#6f6a63" transparent depthWrite={false} />
          </mesh>
        ))}
      </group>
      <primitive object={dust} />
    </>
  );
}

class Boundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function ExperienceStage({ quality, paused, onReady, onFail }: { quality: Quality; paused: boolean; onReady: () => void; onFail: () => void }) {
  const backdrop = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visibility = () => setHidden(document.hidden);
    const fine = window.matchMedia("(pointer: fine)").matches;
    const move = (e: PointerEvent) => {
      experience.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      experience.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    document.addEventListener("visibilitychange", visibility);
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    return () => { document.removeEventListener("visibilitychange", visibility); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div className="stage" ref={backdrop} aria-hidden="true">
      <Boundary onFail={onFail}>
        <Canvas
          flat
          frameloop={paused || hidden ? "never" : "always"}
          dpr={[1, quality === "high" ? 1.75 : 1.5]}
          camera={{ fov: 40, position: [0, 0, 5] }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
        >
          <Suspense fallback={null}><Scene quality={quality} backdrop={backdrop} onReady={onReady} /></Suspense>
        </Canvas>
      </Boundary>
    </div>
  );
}
