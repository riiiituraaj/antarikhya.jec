"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Clouds() {
  const cloudRef = useRef<THREE.Mesh>(null);

  const cloudMap = useTexture("/textures/earth/clouds.jpg");

  cloudMap.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!cloudRef.current) return;

    // Clouds move slightly faster than Earth
    cloudRef.current.rotation.y += delta * 0.07;
  });

  return (
    <mesh
      ref={cloudRef}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[2.03, 128, 128]} />

      <meshStandardMaterial
        map={cloudMap}
        transparent
        opacity={0.32}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </mesh>
  );
}