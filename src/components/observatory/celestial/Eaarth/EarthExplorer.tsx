"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useExplorer } from "@/store/useExplorer";
import { easing } from "maath";
import * as THREE from "three";

export default function EarthExplorer() {
  const { camera } = useThree();

  const exploring = useExplorer((s) => s.active);

  useFrame((_, delta) => {
    if (exploring) {
      easing.damp3(
        camera.position,
        new THREE.Vector3(-1.2, 0.25, 4.5),
        0.2,
        delta
      );

      camera.lookAt(-1.2, 0.25, 0);
    } else {
      easing.damp3(
        camera.position,
        new THREE.Vector3(0, 1.5, 10),
        0.2,
        delta
      );

      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}