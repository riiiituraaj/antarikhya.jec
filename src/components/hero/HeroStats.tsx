"use client";

import { ArrowUpRight } from "lucide-react";

const stats = [
  {
    value: "300+",
    label: "Active Members",
    description: "Astronomy enthusiasts"
  },
  {
    value: "40+",
    label: "Events Hosted",
    description: "Workshops & observations"
  },
  {
    value: "12+",
    label: "Research Projects",
    description: "Student initiatives"
  },
  {
    value: "6+",
    label: "Years of Legacy",
    description: "Building curiosity"
  },
];

export default function HeroStats() {
  return (
    <div className="mt-20 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (
        <div
          key={item.label}
          className="
          group
          relative
          overflow-hidden
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.04]
          p-6
          backdrop-blur-2xl
          transition-all
          duration-500
          hover:-translate-y-2
          hover:border-cyan-400/30
          hover:bg-white/[0.07]
          "
        >

          {/* Glow */}

          <div
            className="
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
            bg-gradient-to-br
            from-cyan-400/10
            via-transparent
            to-transparent
            "
          />

          {/* Number */}

          <h2
            className="
            relative
            text-4xl
            font-black
            tracking-tight
            text-white
            "
          >
            {item.value}
          </h2>

          {/* Label */}

          <p
            className="
            relative
            mt-3
            text-sm
            uppercase
            tracking-[0.25em]
            text-cyan-300
            "
          >
            {item.label}
          </p>

          {/* Description */}

          <p
            className="
            relative
            mt-4
            text-sm
            leading-7
            text-slate-400
            "
          >
            {item.description}
          </p>

          {/* Icon */}

          <ArrowUpRight
            size={18}
            className="
            absolute
            right-6
            top-6
            text-cyan-400/60
            transition-all
            duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
            "
          />

        </div>
      ))}

    </div>
  );
}