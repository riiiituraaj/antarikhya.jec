"use client";

import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Clouds() {
  const cloudRef = useRef<THREE.Mesh>(null);

  const texture = useLoader(
    THREE.TextureLoader,
    "/textures/earth/clouds.jpg"
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!cloudRef.current) return;

    cloudRef.current.rotation.y += delta * 0.009;
  });

  return (
    <mesh ref={cloudRef}>
      <sphereGeometry args={[1.37, 128, 128]} />

      <meshPhysicalMaterial
        map={texture}
        transparent
        opacity={0.42}
        depthWrite={false}
        transmission={0.05}
        roughness={1}
      />
    </mesh>
  );
}