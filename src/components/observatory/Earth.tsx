"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

import Atmosphere from "./Atmosphere";
import Clouds from "./Clouds";
import EarthMaterial from "./EarthMaterial";

import { useObservatory } from "@/store/useObservatory";
import { useExplorer } from "@/store/useExplorer";
import EarthHotspot from "./celestial/Eaarth/EarthHotspot";
import { earthHotspots } from "@/lib/earthHotspots";

type EarthProps = {
  position?: [number, number, number];
};

export default function Earth({
  position = [0, 0, 0],
}: EarthProps) {
  const groupRef = useRef<THREE.Group>(null);

  const hovered = useObservatory((s) => s.hovered);
  const selected = useObservatory((s) => s.selected);

  const setHovered = useObservatory((s) => s.setHovered);
  const setSelected = useObservatory((s) => s.setSelected);

  const exploring = useExplorer((s) => s.active);

  const dragging = useRef(false);

  // Momentum
  const velocity = useRef({
    x: 0,
    y: 0,
  });

  const [daySource, nightSource, normalMap] = useTexture([
    "/textures/earth/earth_day.jpg",
    "/textures/earth/earth_night.jpg",
    "/textures/earth/earth_normal.jpg",
  ]);

  const [dayMap, nightMap] = useMemo(() => {
    const day = daySource.clone();
    const night = nightSource.clone();
    day.colorSpace = THREE.SRGBColorSpace;
    night.colorSpace = THREE.SRGBColorSpace;
    day.needsUpdate = true;
    night.needsUpdate = true;
    return [day, night];
  }, [daySource, nightSource]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Observatory mode
    if (!exploring) {
      groupRef.current.rotation.y += delta * 0.05;
    }

    // Exploration inertia
    if (exploring && !dragging.current) {
      groupRef.current.rotation.y += velocity.current.x;
      groupRef.current.rotation.x += velocity.current.y;

      velocity.current.x *= 0.95;
      velocity.current.y *= 0.95;

      groupRef.current.rotation.x = THREE.MathUtils.clamp(
        groupRef.current.rotation.x,
        -Math.PI / 2,
        Math.PI / 2
      );
    }

    // Floating animation
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.45) * 0.05;

    // Hover animation
    const scale =
      hovered === "earth" || selected === "earth"
        ? 1.05
        : 1;

    groupRef.current.scale.lerp(
      new THREE.Vector3(scale, scale, scale),
      0.08
    );
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
        setHovered("earth");
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
        dragging.current = false;
        setHovered(null);
      }}
      onPointerDown={() => {
        if (exploring) {
          dragging.current = true;
        }
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
      onPointerMove={(e) => {
        if (!exploring || !dragging.current || !groupRef.current)
          return;

        const dx = e.movementX * 0.008;
        const dy = e.movementY * 0.005;

        groupRef.current.rotation.y += dx;
        groupRef.current.rotation.x += dy;

        velocity.current.x = dx;
        velocity.current.y = dy;

        groupRef.current.rotation.x = THREE.MathUtils.clamp(
          groupRef.current.rotation.x,
          -Math.PI / 2,
          Math.PI / 2
        );
      }}
      onClick={() => {
        if (!exploring) {
          setSelected("earth");
        }
      }}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[2.015, 128, 128]} />

        <EarthMaterial
          dayMap={dayMap}
          nightMap={nightMap}
          normalMap={normalMap}
        />
      </mesh>

      <Clouds />

      <Atmosphere />

      {exploring &&
        earthHotspots.map((spot)=>(
        <EarthHotspot

        key={spot.id}

        title={spot.title}

        lat={spot.lat}

        lon={spot.lon}

        />
       ))}
    </group>
  );
}
