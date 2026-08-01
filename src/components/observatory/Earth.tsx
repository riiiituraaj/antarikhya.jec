"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import Atmosphere from "./Atmosphere";
import Clouds from "./Clouds";
import EarthMaterial from "./EarthMaterial";

type EarthProps = {
  position?: [number, number, number];
};

export default function Earth({
  position = [0, 0, 0],
}: EarthProps) {
  const earthRef = useRef<THREE.Mesh>(null);

  const [dayMap, nightMap, normalMap] = useTexture([
    "/textures/earth/earth_day.jpg",
    "/textures/earth/earth_night.jpg",
    "/textures/earth/earth_normal.jpg",
  ]);

  dayMap.colorSpace = THREE.SRGBColorSpace;
  nightMap.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (!earthRef.current) return;

    earthRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group position={position}>
      {/* Earth */}
      <mesh
        ref={earthRef}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[2.015, 128, 128]} />

        <EarthMaterial
          dayMap={dayMap}
          nightMap={nightMap}
          normalMap={normalMap}
        />
      </mesh>

      {/* Clouds */}
      <Clouds />

      {/* Atmosphere */}
     
    </group>
  );
}