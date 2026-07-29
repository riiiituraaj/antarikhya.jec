"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="
      absolute
      bottom-10
      left-1/2
      z-40
      -translate-x-1/2
      "
    >
      <div className="flex flex-col items-center gap-4">

        <p
          className="
          text-xs
          uppercase
          tracking-[0.45em]
          text-slate-400
          "
        >
          Scroll
        </p>

        <div className="h-14 w-px bg-gradient-to-b from-cyan-400 to-transparent" />

      </div>
    </motion.div>
  );
}