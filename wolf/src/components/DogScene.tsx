"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Dog from "@/components/Dog";

export default function DogScene() {
  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Suspense fallback={null}>
        <Dog />
      </Suspense>
    </Canvas>
  );
}
