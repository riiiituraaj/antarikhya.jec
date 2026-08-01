"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig() {
  const { camera, pointer } = useThree();

  const target = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    target.current.set(
      pointer.x * 0.8,
      pointer.y * 0.35 + Math.sin(t * 0.18) * 0.15,
      10 + Math.sin(t * 0.12) * 0.4
    );

    easing.damp3(
      camera.position,
      target.current,
      0.2,
      delta
    );

    easing.damp3(
      lookAt.current,
      new THREE.Vector3(
        pointer.x * 0.12,
        pointer.y * 0.06,
        0
      ),
      0.15,
      delta
    );

    camera.lookAt(lookAt.current);
  });

  return null;
}