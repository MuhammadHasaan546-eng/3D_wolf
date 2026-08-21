"use client";

import { useGLTF } from "@react-three/drei";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const { scene } = useGLTF(MODEL_URL);

  return (
    <primitive
      object={scene}
      position={[0.2, -0.5, 0]}
      rotation={[0, 0.9, 0]}
    />
  );
}

useGLTF.preload(MODEL_URL);
