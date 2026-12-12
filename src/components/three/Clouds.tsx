"use client";

import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Clouds() {
  const cloudRef = useRef<THREE.Mesh>(null);

  const sourceTexture = useLoader(
    THREE.TextureLoader,
    "/textures/earth/clouds.jpg"
  );

  const texture = useMemo(() => {
    const map = sourceTexture.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.needsUpdate = true;
    return map;
  }, [sourceTexture]);

  useFrame((_, delta) => {
    if (!cloudRef.current) return;

    cloudRef.current.rotation.y += delta * 0.009;
  });

  return (
    <mesh ref={cloudRef}>
      <sphereGeometry args={[1.37, 128, 128]} />

      <meshPhysicalMaterial
        map={texture}
        transparent
        opacity={0.42}
        depthWrite={false}
        transmission={0.05}
        roughness={1}
      />
    </mesh>
  );
}
