"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function SaturnRing() {
  const sourceRing = useTexture("/textures/saturn/saturn_ring.png");
  const ring = useMemo(() => {
    const texture = sourceRing.clone();
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, [sourceRing]);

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
