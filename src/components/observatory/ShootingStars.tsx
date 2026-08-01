"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export default function ShootingStars() {
  const star = useRef<THREE.Mesh>(null);

  const direction = useMemo(
    () => new THREE.Vector3(-1, -0.35, 0),
    []
  );

  const timer = useRef(0);
  const active = useRef(false);

  useFrame((_, delta) => {
    if (!star.current) return;

    timer.current += delta;

    // Spawn every 8–15 seconds
    if (!active.current && timer.current > 8 + Math.random() * 7) {
      active.current = true;
      timer.current = 0;

      star.current.position.set(
        30,
        12 + Math.random() * 6,
        -20 + Math.random() * 10
      );

      star.current.visible = true;
    }

    if (active.current) {
      star.current.position.addScaledVector(
        direction,
        delta * 18
      );

      if (star.current.position.x < -35) {
        active.current = false;
        star.current.visible = false;
      }
    }
  });

  return (
      <>
    <mesh ref={star} visible={false}>
      <sphereGeometry args={[0.08, 12, 12]} />

      <meshBasicMaterial
        color="#ffffff"
        toneMapped={false}
      />
    </mesh>

    <mesh
      position={[0, 0, -0.3]}
      visible={false}
    />
  </>
  );
}