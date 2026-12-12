"use client";

import GlassCard from "@/components/common/GlassCard";
import Image from "next/image";

export default function AboutImage() {
  return (
    <div className="relative flex justify-center">

      {/* Glow */}

      <div
        className="
        absolute
        h-[650px]
        w-[650px]
        rounded-full
        bg-cyan-500/10
        blur-[180px]
        "
      />

      {/* Main */}

      <div
        className="
        relative
        h-[650px]
        w-[520px]
        overflow-hidden
        rounded-[40px]
        border
        border-white/10
        bg-gradient-to-b
        from-cyan-400/10
        to-slate-900
        "
      >

        <Image
          src="/images/about/astronaut.png"
          alt="Astronaut"
          fill
          sizes="(max-width: 1024px) 90vw, 520px"
          className="absolute bottom-0 left-1/2 w-[90%] -translate-x-1/2 object-contain"
        />

      </div>

      <GlassCard
        className="
        absolute
        bottom-10
        left-0
        max-w-[260px]
        "
      >

        <p
          className="
          text-xs
          uppercase
          tracking-[0.35em]
          text-cyan-300
          "
        >
          Observatory
        </p>

        <h3
          className="
          mt-3
          text-2xl
          font-bold
          text-white
          "
        >
          Astronomy Research
        </h3>

      </GlassCard>

    </div>
  );
}
