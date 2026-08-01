"use client";

import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function SaturnRing() {
  const ring = useTexture("/textures/saturn/saturn_ring.png");

  ring.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh
      rotation={[Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <ringGeometry args={[1.45, 2.55, 256]} />

      <meshPhysicalMaterial
        map={ring}
        transparent
        alphaMap={ring}
        side={THREE.DoubleSide}
        depthWrite={false}
        roughness={0.95}
        transmission={0}
        opacity={0.9}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}