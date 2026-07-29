"use client";

import { useFrame } from "@react-three/fiber";
import { easing } from "maath";

export default function CameraRig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [
        state.pointer.x * 0.45,
        state.pointer.y * 0.22,
        4,
      ],
      0.18,
      delta
    );

    easing.dampE(
      state.camera.rotation,
      [
        -state.pointer.y * 0.03,
        -state.pointer.x * 0.05,
        0,
      ],
      0.18,
      delta
    );

    state.camera.lookAt(0, 0, 0);
  });

  return null;
}