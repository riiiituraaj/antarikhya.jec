"use client";

import { timeline } from "@/data/timeline";
import TimelineCard from "./TimelineCard";

export default function TimelineLine() {
  return (
    <div className="relative mt-28">

      <div
        className="
        absolute
        top-10
        left-0
        h-[2px]
        w-full
        bg-white/10
        "
      />

      <div
        className="
        relative
        grid
        gap-10
        md:grid-cols-2
        xl:grid-cols-4
        "
      >
        {timeline.map((item) => (
          <TimelineCard
            key={item.year}
            item={item}
          />
        ))}
      </div>

    </div>
  );
}