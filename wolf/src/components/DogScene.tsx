"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import Dog from "@/components/Dog";
import { Suspense, useEffect } from "react";
import { normalMap } from "three/tsl";

// Helper component useThree access karne ke liye
function CameraLogger() {
  const { camera, scene, gl } = useThree();
  console.log("Camera", camera.position);
  camera.position.z = 0.6;

  return null;
}

export default function DogScene() {
  return (
    <Canvas>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Suspense fallback={null}>
        <Dog />
        <OrbitControls makeDefault />
        <CameraLogger />
      </Suspense>
    </Canvas>
  );
}
