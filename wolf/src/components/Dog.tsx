"use client";

import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const { scene } = useGLTF(MODEL_URL);

  const [normalMap, sampleMatCap] = useTexture([
    "/dog_normals.jpg",
    "/matcap/mat-2.png",
  ]).map((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });

  const dogmatiail = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap,
  });

  scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      // child.material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
      (child as THREE.Mesh).material = dogmatiail;

      // texture.normalMap.flipY = false;
      // texture.sampleMatCap.colorSpace = THREE.SRGBColorSpace;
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
