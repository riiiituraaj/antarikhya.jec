"use client";

import { useEffect, useState } from "react";

type Particle = {
  id: number;
  left: string;
  top: string;
};

export default function ParticleField() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }));

    setParticles(generatedParticles);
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