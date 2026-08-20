"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useState } from "react";
import * as THREE from "three";

export default function useEarthVisibility(
  position: THREE.Vector3
) {
  const { camera } = useThree();

  const [visible, setVisible] = useState(true);

  useFrame(() => {
    const cameraDir = new THREE.Vector3();

    cameraDir
      .copy(camera.position)
      .normalize();

    const hotspotDir = position.clone().normalize();

    const dot = hotspotDir.dot(cameraDir);

    setVisible(dot > 0);
  });

  return visible;
}