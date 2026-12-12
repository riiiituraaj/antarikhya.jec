"use client";

import { useMemo } from "react";

type Star = {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
};

export default function StarField() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 180 }, (_, i) => ({
      id: i,
      left: `${randomValue(i * 4 + 1709) * 100}%`,
      top: `${randomValue(i * 4 + 1710) * 100}%`,
      size: randomValue(i * 4 + 1711) * 2 + 1,
      opacity: randomValue(i * 4 + 1712) * 0.8 + 0.2,
    }));
  }, []);

  return (
    <>
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        />
      ))}
    </>
  );
}

function randomValue(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}
