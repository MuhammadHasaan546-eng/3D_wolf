"use client";
import * as THREE from "three";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Dog from "@/components/Dog";
import { Suspense } from "react";

export default function DogScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 0.6] }}
      gl={{
        toneMapping: THREE.ReinhardToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Suspense fallback={null}>
        <Dog />
        <OrbitControls makeDefault />
      </Suspense>
    </Canvas>
  );
}
