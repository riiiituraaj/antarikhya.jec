"use client";

import { useMemo } from "react";
import { Points } from "@react-three/drei";

export default function FloatingDust() {
  const positions = useMemo(() => {
    const arr = new Float32Array(5000 * 3);
    let seed = 287;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 5000; i++) {
      arr[i * 3] = (random() - 0.5) * 40;
      arr[i * 3 + 1] = (random() - 0.5) * 20;
      arr[i * 3 + 2] = (random() - 0.5) * 40;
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
