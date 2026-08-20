"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function BlackHole() {
  const group = useRef<THREE.Group>(null);
  const disk = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.03;
    }

    if (disk.current) {
      disk.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group
      ref={group}
      position={[-28, 14, -80]}
    >
      {/* Event Horizon */}
      <mesh>
        <sphereGeometry args={[1.6, 128, 128]} />
        <meshBasicMaterial
          color="#000000"
          toneMapped={false}
        />
      </mesh>

      {/* Accretion Disk */}
      <mesh
        ref={disk}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry
          args={[2.6, 0.35, 64, 256]}
        />

        <meshBasicMaterial
          color="#b84dff"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Outer Glow */}
      <mesh>
        <sphereGeometry args={[2.8, 64, 64]} />

        <meshBasicMaterial
          color="#7f5cff"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}