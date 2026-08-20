"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import * as THREE from "three";

import { useObservatory } from "@/store/useObservatory";
import { useExplorer } from "@/store/useExplorer";
import { planetPositions } from "@/lib/planetPositions";

export default function CameraRig() {
  const { camera, pointer } = useThree();

  const target = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3());

  const selected = useObservatory((s) => s.selected);
  const reset = useObservatory((s) => s.reset);

  const exploring = useExplorer((s) => s.active);

  // Reset camera on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        reset();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [reset]);

  useFrame((state, delta) => {
    // Let OrbitControls control the camera
    if (exploring) return;

    const t = state.clock.elapsedTime;

    if (selected && planetPositions[selected]) {
      easing.damp3(
        camera.position,
        planetPositions[selected].camera,
        0.18,
        delta
      );

      easing.damp3(
        lookTarget.current,
        planetPositions[selected].target,
        0.18,
        delta
      );
    } else {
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
        lookTarget.current,
        new THREE.Vector3(
          pointer.x * 0.12,
          pointer.y * 0.06,
          0
        ),
        0.15,
        delta
      );
    }

    camera.lookAt(lookTarget.current);
  });

  return null;
}