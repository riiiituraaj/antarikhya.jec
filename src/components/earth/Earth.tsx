"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { useRef } from "react";
import * as THREE from "three";

export default function Earth() {
  const ref = useRef<THREE.Mesh>(null);

  const color = useLoader(
    TextureLoader,
    "/textures/earth/8k_earth_daymap.jpg"
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.1;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.3, 128, 128]} />

      <meshStandardMaterial
        map={color}
        roughness={1}
      />
    </mesh>
  );
}