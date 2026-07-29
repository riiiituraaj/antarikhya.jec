"use client";

import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        `
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-2xl
        p-7
        transition-all
        duration-500
        hover:border-cyan-400/30
        hover:bg-white/[0.06]
        `,
        className
      )}
    >
      {children}
    </div>
  );
}