"use client";

import { ArrowRight } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-5">

      {/* Primary */}

      <button
        className="
        group
        relative
        overflow-hidden
        rounded-full
        border
        border-cyan-400/40
        bg-cyan-400
        px-8
        py-4
        font-semibold
        text-black
        transition-all
        duration-500
        hover:scale-105
        hover:shadow-[0_0_60px_rgba(34,211,238,.35)]
        "
      >

        <span
          className="
          absolute
          inset-0
          translate-x-[-120%]
          bg-gradient-to-r
          from-transparent
          via-white/60
          to-transparent
          transition-transform
          duration-700
          group-hover:translate-x-[120%]
          "
        />

        <span className="relative flex items-center gap-3">

          Explore Missions

          <ArrowRight
            size={18}
            className="
            transition-all
            duration-300
            group-hover:translate-x-1
            "
          />

        </span>

      </button>

      {/* Secondary */}

      <button
        className="
        group
        rounded-full
        border
        border-white/10
        bg-white/[0.04]
        px-8
        py-4
        font-medium
        text-white
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-cyan-400/40
        hover:bg-cyan-400/10
        hover:shadow-[0_0_35px_rgba(34,211,238,.18)]
        "
      >

        <span className="flex items-center gap-3">

          Join Antarikhya

          <ArrowRight
            size={18}
            className="
            transition-transform
            duration-300
            group-hover:translate-x-1
            "
          />

        </span>

      </button>

    </div>
  );
}