"use client";

import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);

  const [
    daySource,
    nightSource,
    normalTexture,
  ] = useLoader(THREE.TextureLoader, [
    "/textures/earth/earth_day.jpg",
    "/textures/earth/earth_night.jpg",
    "/textures/earth/earth_normal.jpg",
  ]);

  const [dayTexture, nightTexture] = useMemo(() => {
    const day = daySource.clone();
    const night = nightSource.clone();
    day.colorSpace = THREE.SRGBColorSpace;
    night.colorSpace = THREE.SRGBColorSpace;
    day.needsUpdate = true;
    night.needsUpdate = true;
    return [day, night];
  }, [daySource, nightSource]);

  useFrame((state, delta) => {
    if (!earthRef.current) return;

    earthRef.current.rotation.y += delta * 0.006;
    earthRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.05;
  });

  return (
    <mesh ref={earthRef} castShadow receiveShadow>
      <sphereGeometry args={[1.35, 128, 128]} />

      <meshStandardMaterial
        map={dayTexture}
        normalMap={normalTexture}
        emissiveMap={nightTexture}
        emissive="#ffffff"
        emissiveIntensity={0.22}
        metalness={0.08}
        roughness={0.88}
      />
    </mesh>
  );
}
