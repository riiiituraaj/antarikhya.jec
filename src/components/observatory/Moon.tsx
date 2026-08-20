"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import { useObservatory } from "@/store/useObservatory";

export default function Moon() {
  const orbitRef = useRef<THREE.Group>(null);
  const moonRef = useRef<THREE.Mesh>(null);

  const hovered = useObservatory((s) => s.hovered);
  const selected = useObservatory((s) => s.selected);

  const setHovered = useObservatory((s) => s.setHovered);
  const setSelected = useObservatory((s) => s.setSelected);

  const moonTexture = useLoader(
    THREE.TextureLoader,
    "/textures/moon/moon_8k.jpg"
  );

  moonTexture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.12;
    }

    if (moonRef.current) {
      moonRef.current.rotation.y += delta * 0.02;

      moonRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.12;

      const scale =
        hovered === "moon" || selected === "moon"
          ? 1.1
          : 1;

      moonRef.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        0.08
      );
    }
  });

  return (
    <group
      ref={orbitRef}
      rotation={[0.12, 0, 0]}
    >
      <mesh
        ref={moonRef}
        position={[5, 0, 0]}
        castShadow
        receiveShadow
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
          setHovered("moon");
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
          setHovered(null);
        }}
        onClick={() => setSelected("moon")}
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