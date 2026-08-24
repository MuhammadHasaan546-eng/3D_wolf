"use client";

import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const model = useGLTF(MODEL_URL);
  const { scene } = model;
  const { actions } = useAnimations(model.animations, scene);

  useEffect(() => {
    actions["Take 001"]?.reset().setEffectiveTimeScale(1).fadeIn(0.5).play();
  }, [actions]);

  // Keep texture URLs rooted at /public. DDS files require an explicit DDSLoader
  // and are not needed here because the project already contains a JPG fallback.
  const [sampleMatCap, branchMap] = useTexture([
    "/matcap/mat-2.png",
    "/rendom2.jpg",
  ]);

  const dogmatiail = new THREE.MeshMatcapMaterial({
    matcap: sampleMatCap,
  });
  const branchMatarial = new THREE.MeshStandardMaterial({
    map: branchMap,
  });

  scene.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    child.material = child.name.includes("DOG") ? dogmatiail : branchMatarial;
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
