"use client";

export default function PlanetStats({
  stats,
}: {
  stats: string[][];
}) {
  return (
    <div className="mt-8 space-y-4">

      {stats.map(([label, value]) => (
        <div
          key={label}
          className="flex justify-between text-white/80"
        >
          <span>{label}</span>

          <span>{value}</span>

        </div>
      ))}

    </div>
  );
}