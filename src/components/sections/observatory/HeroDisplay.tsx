"use client";

import Link from "next/link";

export default function HeroDisplay() {
  return (
    <div className="relative mt-20 flex h-[700px] items-center justify-center overflow-hidden rounded-[40px] border border-white/10 bg-[#07111F]/40 backdrop-blur-xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1d4ed833,transparent_70%)]" />

      {/* Temporary Earth Placeholder */}
      <div className="flex h-72 w-72 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-8xl">
        🌍
      </div>

      <div className="absolute bottom-10 left-10 max-w-md">
        <h3 className="text-4xl font-bold text-white">
          Tonight&apos;s Sky
        </h3>

        <p className="mt-4 text-lg text-slate-300">
          Explore celestial events, visible planets, and upcoming observation sessions.
        </p>

        <Link
          href="/observatory"
          className="mt-8 inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-6 py-3 text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
        >
          Launch Observatory →
        </Link>
      </div>
    </div>
  );
}
