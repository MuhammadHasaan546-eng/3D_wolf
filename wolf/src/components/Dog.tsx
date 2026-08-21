"use client";

import { OrbitControls, useGLTF } from "@react-three/drei";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const { scene } = useGLTF(MODEL_URL);

  return (
    <>
      <primitive object={scene} />
      <OrbitControls makeDefault />
    </>
  );
}

useGLTF.preload(MODEL_URL);
