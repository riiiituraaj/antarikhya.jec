"use client";

import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Galaxy() {
  const texture = useLoader(
    THREE.TextureLoader,
    "/textures/sky/milkyway.jpg"
  );

  return (
    <mesh scale={250}>
      <sphereGeometry args={[1, 64, 64]} />

      <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
      />
    </mesh>
  );
}