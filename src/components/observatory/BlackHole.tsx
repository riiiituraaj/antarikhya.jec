"use client";

import { useMemo, type RefObject } from "react";
import type { ShaderMaterial } from "three";
import {
  accretionFragment,
  plateVertex,
} from "@/components/space/celestialShaders";

export default function BlackHole({
  material,
  distant = true,
}: {
  material?: RefObject<ShaderMaterial | null>;
  distant?: boolean;
}) {
  const uniforms = useMemo(() => ({ phase: { value: 0 } }), []);
  return (
    <mesh
      position={distant ? [-23, 12, -70] : [0, 0, 0]}
      scale={distant ? 4 : 1}
    >
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={plateVertex}
        fragmentShader={accretionFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
