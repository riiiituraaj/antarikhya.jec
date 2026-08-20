"use client";

import { useMemo } from "react";
import { Points } from "@react-three/drei";
import * as THREE from "three";

export default function FloatingDust() {
  const positions = useMemo(() => {
    const arr = new Float32Array(5000 * 3);

    for (let i = 0; i < 5000; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }

    return arr;
  }, []);

  return (
    <Points
      positions={positions}
      stride={3}
    >
      <pointsMaterial
        color="#88ccff"
        size={0.03}
        transparent
        opacity={0.18}
        depthWrite={false}
      />
    </Points>
  );
}