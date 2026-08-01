"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface CelestialBodyProps {
  texture: string;
  normalMap?: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  initialAngle?: number;
}

export default function CelestialBody({
  texture,
  normalMap,
  radius,
  orbitRadius,
  orbitSpeed,
  rotationSpeed,
  initialAngle = 0,
}: CelestialBodyProps) {
  const orbit = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);

  const maps = useLoader(
    THREE.TextureLoader,
    normalMap ? [texture, normalMap] : [texture]
  );

  const colorMap = maps[0];
  const normal = maps.length > 1 ? maps[1] : undefined;

  useFrame((_, delta) => {
    if (orbit.current) {
      orbit.current.rotation.y += orbitSpeed * delta;
    }

    if (body.current) {
      body.current.rotation.y += rotationSpeed * delta;
    }
  });

  return (
    <group
      ref={orbit}
      rotation={[0, initialAngle, 0]}
    >
      <mesh
        ref={body}
        position={[orbitRadius, 0, 0]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[radius, 64, 64]} />

        <meshStandardMaterial
          map={colorMap}
          normalMap={normal}
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
}