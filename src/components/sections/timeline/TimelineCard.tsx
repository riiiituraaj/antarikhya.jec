"use client";

import GlassCard from "@/components/common/GlassCard";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export default function TimelineCard({
  item,
}: {
  item: TimelineItem;
}) {
  return (
    <div className="relative pt-10">

      {/* Dot */}

      <div
        className="
        absolute
        top-7
        left-8
        h-5
        w-5
        rounded-full
        border-4
        border-[#02030A]
        bg-cyan-400
        shadow-[0_0_25px_rgba(34,211,238,.7)]
        "
      />

      <GlassCard>

        <p
          className="
          text-sm
          uppercase
          tracking-[0.35em]
          text-cyan-300
          "
        >
          {item.year}
        </p>

        <h3
          className="
          mt-5
          text-2xl
          font-bold
          text-white
          "
        >
          {item.title}
        </h3>

        <p
          className="
          mt-5
          leading-8
          text-slate-400
          "
        >
          {item.description}
        </p>

      </GlassCard>

    </div>
  );
}