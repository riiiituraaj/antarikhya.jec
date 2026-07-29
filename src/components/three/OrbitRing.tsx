"use client";

import * as THREE from "three";

export default function OrbitRing() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[1.9, 1.92, 256]} />

      <meshBasicMaterial
        color="#7db8ff"
        transparent
        opacity={0.18}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
