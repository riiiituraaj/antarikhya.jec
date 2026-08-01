"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Moon() {
  const orbitRef = useRef<THREE.Group>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  const moonTexture = useLoader(
    THREE.TextureLoader,
    "/textures/moon/moon_8k.jpg"
  );

  useFrame((state, delta) => {
    if (orbitRef.current) {
      // Orbit around Earth
      orbitRef.current.rotation.y += delta * 0.12;
    }

    if (moonRef.current) {
      // Self rotation
      moonRef.current.rotation.y += delta * 0.02;

      // Slight orbital bobbing
      moonRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
    }
  });

  return (
    <group
      ref={orbitRef}
      rotation={[0.12, 0, 0]} // Slight orbital tilt
    >
      {/* Moon */}
      <mesh
        ref={moonRef}
        position={[5, 0, 0]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[0.55, 96, 96]} />

        <meshStandardMaterial
          map={moonTexture}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

     
    </group>
  );
}