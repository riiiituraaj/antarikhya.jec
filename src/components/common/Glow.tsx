import { cn } from "@/lib/utils";

interface GlowProps {
  className?: string;
}

export default function Glow({
  className,
}: GlowProps) {
  return (
    <div
      className={cn(
        "absolute rounded-full blur-[150px]",
        "bg-blue-500/20",
        className
      )}
    />
  );
}