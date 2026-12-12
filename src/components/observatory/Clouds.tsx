"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Clouds() {
  const cloudRef = useRef<THREE.Mesh>(null);

  const sourceMap = useTexture("/textures/earth/clouds.jpg");
  const cloudMap = useMemo(() => {
    const map = sourceMap.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.needsUpdate = true;
    return map;
  }, [sourceMap]);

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
