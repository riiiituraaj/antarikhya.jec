"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function BlackHole() {
  const diskRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (diskRef.current) {
      diskRef.current.rotation.z += delta * 0.35;
    }

    if (glowRef.current) {
      glowRef.current.rotation.z -= delta * 0.12;
    }
  });

  return (
    <group position={[18, 8, -35]}>

      {/* Event Horizon */}

      <mesh>
        <sphereGeometry args={[1.25, 64, 64]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Accretion Disk */}

      <mesh
        ref={diskRef}
        rotation={[Math.PI / 2.5, 0, 0]}
      >
        <torusGeometry args={[2.4, 0.35, 32, 256]} />

        <meshBasicMaterial
          color="#ffb347"
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Outer Glow */}

      <mesh
        ref={glowRef}
        rotation={[Math.PI / 2.5, 0, 0]}
      >
        <torusGeometry args={[2.75, 0.15, 32, 256]} />

        <meshBasicMaterial
          color="#66ccff"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Halo */}

      <mesh scale={2.2}>
        <sphereGeometry args={[1.3, 64, 64]} />

        <meshBasicMaterial
          color="#55ccff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}