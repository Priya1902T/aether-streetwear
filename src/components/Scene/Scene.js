'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import Garment from './Garment';
import styles from './Scene.module.css';

// Interactive 3D garment viewer used on the product page.
export default function Scene({ modelType = 'hoodie', color = '#ffffff' }) {
  return (
    <div className={styles.embedded}>
      <Canvas camera={{ position: [0, 0, 6.5], fov: 35 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <spotLight position={[-10, -10, -5]} angle={0.15} penumbra={1} intensity={0.5} />

        <Suspense fallback={null}>
          <Garment key={modelType} type={modelType} color={color} />
          {/* Procedural studio lighting: no network fetch needed */}
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={3} position={[0, 5, -5]} scale={[10, 4, 1]} />
            <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} scale={[4, 6, 1]} />
            <Lightformer form="rect" intensity={2} position={[5, 1, 2]} scale={[4, 6, 1]} />
          </Environment>
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
