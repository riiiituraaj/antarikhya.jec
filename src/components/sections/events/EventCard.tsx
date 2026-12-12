"use client";

import Image from "next/image";

interface Event {
  title: string;
  category: string;
  image: string;
  date: string;
}

export default function EventCard({
  event,
}: {
  event: Event;
}) {
  return (
    <div
      className="
      group
      relative
      h-[520px]
      overflow-hidden
      rounded-[32px]
      border
      border-white/10
      bg-[#0A1020]
      "
    >
      <Image
        src={event.image}
        alt={event.title}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#02030A] via-[#02030A]/40 to-transparent" />

      <div className="absolute left-6 top-6">
        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-300">
          {event.category}
        </span>
      </div>

      <div className="absolute bottom-8 left-8 right-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          {event.date}
        </p>

        <h3 className="mt-4 text-3xl font-bold text-white">
          {event.title}
        </h3>
      </div>
    </div>
  );
}
