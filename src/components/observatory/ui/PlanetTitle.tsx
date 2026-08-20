"use client";

export default function PlanetTitle({
  emoji,
  title,
  subtitle,
}: {
  emoji: string;
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-wide">
        {emoji} {title}
      </h1>

      <p className="mt-2 text-white/60">
        {subtitle}
      </p>
    </>
  );
}