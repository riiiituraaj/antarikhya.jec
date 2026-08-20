"use client";

import { OrbitControls } from "@react-three/drei";
import { useExplorer } from "@/store/useExplorer";

export default function ExplorerControls() {
  const active = useExplorer((state) => state.active);

  if (!active) return null;

  return (
    <OrbitControls
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
      minDistance={2.5}
      maxDistance={8}
      target={[-1.2, 0.25, 0]}
    />
  );
}