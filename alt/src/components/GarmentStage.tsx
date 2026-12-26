"use client";

import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type GarmentColor = {
  name: string;
  hex: string;
  tint: string;
};

export const COLORWAYS: GarmentColor[] = [
  { name: "Midnight", hex: "#17191a", tint: "#111214" },
  { name: "Stone", hex: "#c9c5bf", tint: "#b9b6af" },
  { name: "Espresso", hex: "#322115", tint: "#47301e" },
  { name: "Moss", hex: "#53634e", tint: "#53674a" },
  { name: "Plum", hex: "#3d2c3a", tint: "#533648" },
];

type Props = {
  colorIndex: number;
  scrollProgress: React.MutableRefObject<number>;
};

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 transformed = position;
    // Gentle fabric-like volume rather than a perfectly flat photographic surface.
    transformed.z += sin(uv.x * 3.14159) * sin(uv.y * 3.14159) * 0.12;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec3 uTint;
  uniform float uMix;
  varying vec2 vUv;

  void main() {
    vec4 texel = texture2D(uTexture, vUv);
    if (texel.a < 0.01) discard;

    float light = dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722));
    // Leave the photographed lime piping and the little chest star intact.
    float isLime = smoothstep(0.04, 0.16, texel.g - texel.r)
                 * smoothstep(0.08, 0.25, texel.g);
    vec3 recolored = uTint * (0.59 + 1.7 * pow(light, 0.75))
                   + vec3(pow(light, 2.0) * 0.13);
    vec3 newColor = mix(recolored, texel.rgb, isLime);
    gl_FragColor = vec4(mix(texel.rgb, newColor, uMix), texel.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function GarmentMesh({ colorIndex, scrollProgress }: Props) {
  const texture = useLoader(THREE.TextureLoader, "/assets/orbit-hoodie.png");
  const { size, invalidate } = useThree();
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const selectedTint = useMemo(() => new THREE.Color(COLORWAYS[colorIndex].tint), [colorIndex]);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    invalidate();
  }, [texture, invalidate]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTint: { value: new THREE.Color("#111214") },
      uMix: { value: 0 },
    }),
    [texture],
  );

  const mobile = size.width < 900;
  const scale = mobile
    ? Math.min(size.width / 720, 0.75)
    : Math.min(size.width / 1672, size.height / 941);

  // Asset is cut directly from the provided 1672x941 reference:
  // original bounds (477, 50) – (1129, 816).
  const width = (652 * scale) / 100;
  const height = (766 * scale) / 100;
  const centerX = mobile ? 0 : (-33 * scale) / 100;
  const centerY = mobile
    ? (size.height * 0.5 - 395) / 100
    : (37 * scale) / 100;

  useFrame(({ clock }, delta) => {
    if (!mesh.current) return;
    const progress = scrollProgress.current;
    const easing = 1 - Math.exp(-2.3 * delta);
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, pointer.current.x * 0.075 + progress * 0.1, easing);
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, -pointer.current.y * 0.045 - progress * 0.06, easing);
    const targetScale = 1 + progress * 0.13;
    mesh.current.scale.setScalar(THREE.MathUtils.lerp(mesh.current.scale.x, targetScale, easing));
    mesh.current.position.x = centerX + Math.sin(clock.elapsedTime * 0.38) * 0.025;
    mesh.current.position.y = centerY + Math.sin(clock.elapsedTime * 0.78) * 0.075 - progress * 0.68;
    uniforms.uTint.value.lerp(selectedTint, easing * 3);
    uniforms.uMix.value = THREE.MathUtils.lerp(uniforms.uMix.value, colorIndex === 0 ? 0 : 0.95, easing * 2.5);
  });

  return (
    <mesh ref={mesh} position={[centerX, centerY, 0]} renderOrder={3}>
      <planeGeometry args={[width, height, 32, 36]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

// R3F rethrows renderer errors (no WebGL, failed texture load) into React, which
// would otherwise replace the whole page with Next's "Application error" screen.
class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <div className="garment-image-fallback" /> : this.props.children;
  }
}

export default function GarmentStage(props: Props) {
  return (
    <div className="garment-stage" aria-hidden="true">
      <div className="hoodie-ground-shadow" />
      <CanvasBoundary>
        <Canvas
            className="garment-canvas"
            orthographic
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            camera={{ position: [0, 0, 20], zoom: 100, near: 0.1, far: 100 }}
            dpr={[1, 2]}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
            fallback={<div className="garment-image-fallback" />}
            onPointerMissed={() => undefined}
          >
            <Suspense fallback={null}>
              <GarmentMesh {...props} />
            </Suspense>
        </Canvas>
      </CanvasBoundary>
    </div>
  );
}
