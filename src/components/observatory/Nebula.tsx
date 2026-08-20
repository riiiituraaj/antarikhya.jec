"use client";

import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Nebula() {
  const texture = useTexture(
    "/textures/sky/nebula.png"
  );

  return (
    <mesh scale={220}>
      <sphereGeometry args={[1, 64, 64]} />

      <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
        transparent
        opacity={0.25}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}