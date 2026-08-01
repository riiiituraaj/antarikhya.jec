"use client";

import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

export default function Nebula() {
  const nebula1 = useRef<THREE.Mesh>(null);
  const nebula2 = useRef<THREE.Mesh>(null);
  const nebula3 = useRef<THREE.Mesh>(null);

  const texture = useTexture(
    "/textures/sky/nebula.png"
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    nebula1.current!.rotation.y += delta * 0.002;
    nebula2.current!.rotation.y -= delta * 0.0015;
    nebula3.current!.rotation.x += delta * 0.001;
  });

  return (
    <>
      <mesh ref={nebula1} scale={180}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          map={texture}
          side={THREE.BackSide}
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={nebula2}
        scale={170}
        rotation={[0, Math.PI / 4, 0]}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          map={texture}
          side={THREE.BackSide}
          transparent
          opacity={0.15}
          color="#88aaff"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={nebula3}
        scale={160}
        rotation={[Math.PI / 5, 0, 0]}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          map={texture}
          side={THREE.BackSide}
          transparent
          opacity={0.12}
          color="#ff99dd"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}