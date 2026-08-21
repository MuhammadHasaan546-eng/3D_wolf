"use client";

import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { normalMap } from "three/tsl";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const { scene } = useGLTF(MODEL_URL);

  const texture = useTexture({
    normalMap: "/dog_normals.jpg",
  });

  scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      // child.material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
      (child as THREE.Mesh).material = new THREE.MeshMatcapMaterial({
        normalMap: texture.normalMap,
        color: 0x00ff00,
      });
      texture.normalMap.flipY = false;
    }
  });

  return (
    <primitive
      object={scene}
      position={[0.2, -0.5, 0]}
      rotation={[0, 0.7, 0]}
    />
  );
}

useGLTF.preload(MODEL_URL);
