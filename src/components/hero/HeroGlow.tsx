"use client";

export default function HeroGlow() {
  return (
    <>
      <div
        className="
        absolute
        right-[18%]
        top-1/2
        h-[700px]
        w-[700px]
        -translate-y-1/2
        rounded-full
        bg-cyan-400/15
        blur-[240px]
        "
      />

      <div
        className="
        absolute
        right-[22%]
        top-1/2
        h-[450px]
        w-[450px]
        -translate-y-1/2
        rounded-full
        bg-blue-500/10
        blur-[120px]
        "
      />
    </>
  );
}