"use client";

import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

const MODEL_URL = "/models/dog.drc.glb";

export default function Dog() {
  const model: any = useGLTF(MODEL_URL);
  const scene = model.scene;
  const { actions } = useAnimations(model.animations, scene);

  useEffect(() => {
    actions["Take 001"]?.reset().setEffectiveTimeScale(1).fadeIn(0.5).play();
  }, [actions]);

  const [normalMap, sampleMatCap, branchMap, branchNormaMap] = useTexture([
    "/dog_normals.jpg",
    "/matcap/mat-2.png",
    "/models/branches_diffuse.dds",
    "/models/branches_normals .dds",
  ]).map((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });

  const dogmatiail = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatCap,
  });
  const branchMatarial = new THREE.MeshStandardMaterial({
    map: branchMap,
    normalMap: branchNormaMap,
  });

  scene.traverse((child: any) => {
    if (child.name.includes("DOG")) {
      // child.material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
      (child as THREE.Mesh).material = dogmatiail;

      // texture.normalMap.flipY = false;
      // texture.sampleMatCap.colorSpace = THREE.SRGBColorSpace;
    } else {
      (child as THREE.Mesh).material = branchMatarial;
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
