"use client";

import GlassCard from "@/components/common/GlassCard";
import { aboutCards } from "@/data/about";

export default function AboutCards() {
  return (
    <div className="mt-14 grid gap-5">

      {aboutCards.map((card) => (

        <GlassCard
          key={card.title}
          className="group"
        >

          <h3
            className="
            text-xl
            font-semibold
            text-white
            transition-colors
            duration-300
            group-hover:text-cyan-300
            "
          >
            {card.title}
          </h3>

          <p
            className="
            mt-4
            leading-8
            text-slate-400
            "
          >
            {card.description}
          </p>

        </GlassCard>

      ))}
    </div>
  );
}