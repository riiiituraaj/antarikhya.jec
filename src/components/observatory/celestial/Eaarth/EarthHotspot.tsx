"use client";

import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { latLonToVector } from "@/lib/latLonToVector";

interface Props {
  title: string;
  lat: number;
  lon: number;
}

export default function EarthHotspot({
  title,
  lat,
  lon,
}: Props) {
  const { camera } = useThree();

  const groupRef = useRef<THREE.Group>(null);

  const glowRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);

  const position = useMemo(
    () => latLonToVector(lat, lon, 2.06),
    [lat, lon]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current || !glowRef.current) return;

    // Pulse glow
    const scale =
      1 + Math.sin(clock.elapsedTime * 3) * 0.15;

    glowRef.current.scale.setScalar(scale);

    // Hide behind Earth
    const worldPos = new THREE.Vector3();
    groupRef.current.getWorldPosition(worldPos);

    const cameraDir = camera.position.clone().normalize();
    const hotspotDir = worldPos.clone().normalize();

    groupRef.current.visible =
      hotspotDir.dot(cameraDir) > 0;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Pin */}

      <mesh
        raycast={() => null}
      >
        <sphereGeometry args={[0.03, 20, 20]} />

        <meshBasicMaterial color="#62C8FF" />
      </mesh>

      {/* Glow */}

      <mesh
        ref={glowRef}
        raycast={() => null}
      >
        <sphereGeometry args={[0.055, 20, 20]} />

        <meshBasicMaterial
          color="#62C8FF"
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Invisible hover area */}

      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.09, 20, 20]} />

        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {hovered && (
        <Html
          center
          distanceFactor={8}
          occlude
          pointerEvents="none"
        >
          <div
            className="
            rounded-full
            border
            border-cyan-400/20
            bg-black/70
            px-3
            py-1
            text-xs
            text-white
            whitespace-nowrap
            backdrop-blur-xl
            "
          >
            📍 {title}
          </div>
        </Html>
      )}
    </group>
  );
}