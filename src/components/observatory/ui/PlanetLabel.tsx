"use client";

import { Html } from "@react-three/drei";

interface PlanetLabelProps {
  title: string;
}

export default function PlanetLabel({
  title,
}: PlanetLabelProps) {
  return (
    <Html center distanceFactor={8}>
      <div
        className="
        rounded-full
        border
        border-white/20
        bg-black/30
        px-4
        py-2
        text-xs
        font-semibold
        tracking-[0.3em]
        text-white
        backdrop-blur-xl
        whitespace-nowrap
        pointer-events-none
        "
      >
        {title.toUpperCase()}
      </div>
    </Html>
  );
}