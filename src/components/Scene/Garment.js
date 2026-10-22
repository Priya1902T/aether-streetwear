'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { gsap } from 'gsap';

// Procedural garments built from primitives so the viewer works without assets.
// INSTRUCTION: to use real scans, drop .glb files in /public/models/, load them with
// `useGLTF` and render `<primitive object={scene} />` in place of the bodies below.

const TRIM = '#d9d9d9';

function Sleeve({ side, length, angle, radius, color, material }) {
  return (
    <group position={[side * 0.88, 0.72, 0]} rotation={[0, 0, side * angle]}>
      <mesh position={[0, -length / 2, 0]}>
        <cylinderGeometry args={[radius, radius * 0.85, length, 32]} />
        <meshStandardMaterial color={color} {...material} />
      </mesh>
      <mesh position={[0, -length, 0]}>
        <cylinderGeometry args={[radius * 0.86, radius * 0.86, 0.1, 32]} />
        <meshStandardMaterial color={color} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
}

function Torso({ height, color, material, flat = 0.58 }) {
  return (
    <group scale={[1, 1, flat]}>
      <mesh position={[0, 0.85 - height / 2, 0]}>
        <cylinderGeometry args={[0.8, 0.88, height, 48]} />
        <meshStandardMaterial color={color} {...material} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <sphereGeometry args={[0.84, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
        <meshStandardMaterial color={color} {...material} />
      </mesh>
      <mesh position={[0, 0.85 - height + 0.05, 0]}>
        <cylinderGeometry args={[0.89, 0.89, 0.12, 48]} />
        <meshStandardMaterial color={color} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
}

function Tee({ color }) {
  const material = { roughness: 0.92, metalness: 0 };
  return (
    <group>
      <Torso height={1.85} color={color} material={material} />
      <Sleeve side={1} length={0.55} angle={1.1} radius={0.3} color={color} material={material} />
      <Sleeve side={-1} length={0.55} angle={1.1} radius={0.3} color={color} material={material} />
      <mesh position={[0, 0.92, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.8, 1]}>
        <torusGeometry args={[0.3, 0.05, 16, 48]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  );
}

function Sweatshirt({ color }) {
  const material = { roughness: 0.95, metalness: 0 };
  return (
    <group>
      <Torso height={1.95} color={color} material={material} flat={0.62} />
      <Sleeve side={1} length={1.45} angle={0.3} radius={0.3} color={color} material={material} />
      <Sleeve side={-1} length={1.45} angle={0.3} radius={0.3} color={color} material={material} />
      <mesh position={[0, 0.93, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.8, 1]}>
        <torusGeometry args={[0.32, 0.07, 16, 48]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  );
}

function Hoodie({ color }) {
  const material = { roughness: 0.95, metalness: 0 };
  return (
    <group>
      <Torso height={2.0} color={color} material={material} flat={0.66} />
      <Sleeve side={1} length={1.5} angle={0.32} radius={0.31} color={color} material={material} />
      <Sleeve side={-1} length={1.5} angle={0.32} radius={0.31} color={color} material={material} />
      <mesh position={[0, 1.0, -0.28]} scale={[1, 0.9, 0.8]}>
        <sphereGeometry args={[0.5, 32, 24]} />
        <meshStandardMaterial color={color} {...material} />
      </mesh>
      <mesh position={[0, 0.94, 0.14]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.36, 0.1, 20, 48]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
      <mesh position={[0, -0.55, 0.58]}>
        <boxGeometry args={[1.0, 0.5, 0.06]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[x, 0.55, 0.57]}>
          <cylinderGeometry args={[0.015, 0.015, 0.55, 8]} />
          <meshStandardMaterial color={TRIM} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Jacket({ color }) {
  const material = { roughness: 0.42, metalness: 0.12 };
  return (
    <group>
      <Torso height={2.0} color={color} material={material} flat={0.62} />
      <Sleeve side={1} length={1.6} angle={0.26} radius={0.3} color={color} material={material} />
      <Sleeve side={-1} length={1.6} angle={0.26} radius={0.3} color={color} material={material} />
      <mesh position={[0, 0.98, -0.02]}>
        <cylinderGeometry args={[0.36, 0.42, 0.26, 40, 1, true]} />
        <meshStandardMaterial color={color} side={2} {...material} />
      </mesh>
      <mesh position={[0, -0.1, 0.53]}>
        <boxGeometry args={[0.035, 2.0, 0.03]} />
        <meshStandardMaterial color={TRIM} roughness={0.25} metalness={0.9} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.42, -0.5, 0.54]}>
          <boxGeometry args={[0.32, 0.03, 0.03]} />
          <meshStandardMaterial color={TRIM} roughness={0.3} metalness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

const garments = { tshirt: Tee, sweatshirt: Sweatshirt, hoodie: Hoodie, jacket: Jacket };

export default function Garment({ type = 'tshirt', color = '#f0f0f0' }) {
  const group = useRef();
  const Body = garments[type] || Tee;

  // Entrance pop
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(group.current.scale, { x: 0.6, y: 0.6, z: 0.6, duration: 0.9, ease: 'back.out(1.6)' });
    });
    return () => ctx.revert();
  }, [type]);

  // Idle spin + gentle float
  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.35;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
  });

  return (
    <group ref={group} dispose={null}>
      <Body color={color} />
    </group>
  );
}
