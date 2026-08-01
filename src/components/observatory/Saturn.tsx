"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import SaturnRing from "./SaturnRing";

export default function Saturn() {
  const saturnRef = useRef<THREE.Mesh>(null);

  const texture = useTexture(
    "/textures/saturn/saturn.jpg"
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!saturnRef.current) return;

    saturnRef.current.rotation.y += delta * 0.025;
  });

  return (
    <group
      position={[12, 4, -8]}
      rotation={[0.45, 0.25, 0]}
    >
      <mesh
        ref={saturnRef}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1.15, 128, 128]} />

        <meshPhysicalMaterial
          map={texture}
          roughness={1}
          metalness={0}
          clearcoat={0.05}
          envMapIntensity={1}
        />
      </mesh>

      <SaturnRing />
    </group>
  );
}