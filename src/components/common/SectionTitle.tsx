"use client";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <>
      <p className="text-sm uppercase tracking-[0.45em] text-cyan-300">
        {eyebrow}
      </p>

      <h2 className="mt-8 text-5xl font-black leading-tight text-white lg:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-400">
          {description}
        </p>
      )}
    </>
  );
}