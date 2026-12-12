"use client";

import { useMemo } from "react";

type Particle = {
  id: number;
  left: string;
  top: string;
};

export default function ParticleField() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${randomValue(i * 2 + 913) * 100}%`,
      top: `${randomValue(i * 2 + 914) * 100}%`,
    }));
  }, []);

  return (
    <>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="
            absolute
            h-2
            w-2
            rounded-full
            bg-cyan-300/20
            blur-sm
          "
          style={{
            left: particle.left,
            top: particle.top,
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
