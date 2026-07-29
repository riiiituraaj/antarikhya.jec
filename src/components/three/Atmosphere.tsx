"use client";

import * as THREE from "three";

export default function Atmosphere() {
  return (
    <mesh scale={1.08}>
      <sphereGeometry args={[1.35, 128, 128]} />

      <meshBasicMaterial
        color="#62B4FF"
        side={THREE.BackSide}
        transparent
        opacity={0.08}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}