"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Stars() {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();

    const COUNT = 15000;

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#ffd6a5"),
      new THREE.Color("#dbeafe"),
      new THREE.Color("#fff7cc"),
    ];
    let seed = 1801;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < COUNT; i++) {
      const r = 180 + random() * 450;

      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      positions[i * 3] =
        r * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] =
        r * Math.cos(phi);

      positions[i * 3 + 2] =
        r * Math.sin(phi) * Math.sin(theta);

      const c =
        palette[Math.floor(random() * palette.length)];

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    g.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    g.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    return g;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y =
      state.clock.elapsedTime * 0.002;
  });

  return (
    <points
      ref={ref}
      geometry={geometry}
    >
      <pointsMaterial
        vertexColors
        size={0.42}
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
