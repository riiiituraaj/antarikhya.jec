"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import SaturnRing from "./SaturnRing";

import { useObservatory } from "@/store/useObservatory";

export default function Saturn() {
  const orbitRef = useRef<THREE.Group>(null);
  const saturnRef = useRef<THREE.Mesh>(null);

  const hovered = useObservatory((s) => s.hovered);
  const selected = useObservatory((s) => s.selected);

  const setHovered = useObservatory((s) => s.setHovered);
  const setSelected = useObservatory((s) => s.setSelected);

  const sourceTexture = useTexture(
    "/textures/saturn/saturn.jpg"
  );
  const texture = useMemo(() => {
    const map = sourceTexture.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.needsUpdate = true;
    return map;
  }, [sourceTexture]);

  useFrame((state, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.02;
    }

    if (saturnRef.current) {
      saturnRef.current.rotation.y += delta * 0.03;

      saturnRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.08;

      const scale =
        hovered === "saturn" || selected === "saturn"
          ? 1.05
          : 1;

      saturnRef.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        0.08
      );
    }
  });

  return (
    <group ref={orbitRef}>
      <group
        position={[10, 2, -15]}
        rotation={[0.45, 0.25, 0]}
      >
        <mesh
          ref={saturnRef}
          castShadow
          receiveShadow
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
            setHovered("saturn");
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
            setHovered(null);
          }}
          onClick={() => setSelected("saturn")}
        >
          <sphereGeometry args={[1.15, 128, 128]} />

          <meshPhysicalMaterial
            map={texture}
            roughness={0.95}
            metalness={0}
            clearcoat={0.08}
            clearcoatRoughness={0.3}
            envMapIntensity={1.5}
          />
        </mesh>

        <SaturnRing />
      </group>
    </group>
  );
}
