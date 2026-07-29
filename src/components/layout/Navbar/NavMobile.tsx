"use client";

import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";

export default function NavMobile() {
  return (
    <button
      
  className={cn(
    "flex",
    "h-11",
    "w-11",
    "items-center",
    "justify-center",
    "rounded-full",
    "border",
    "border-white/10",
    "bg-white/5",
    "backdrop-blur-xl",
    "lg:hidden"
  )}
>
      aria-label="Open navigation menu"
    
      <Menu size={18} />
    </button>
  );
}