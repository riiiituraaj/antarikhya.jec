"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Nebula 1 */}

      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 22,
          ease: "easeInOut",
        }}
        className="
        absolute
        -left-72
        top-[-120px]
        h-[950px]
        w-[950px]
        rounded-full
        bg-cyan-500/10
        blur-[220px]
        "
      />

      {/* Nebula 2 */}

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 100, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 28,
          ease: "easeInOut",
        }}
        className="
        absolute
        right-[-450px]
        bottom-[-350px]
        h-[1100px]
        w-[1100px]
        rounded-full
        bg-blue-600/10
        blur-[250px]
        "
      />

      {/* Top Glow */}

      <div
        className="
        absolute
        left-1/2
        top-0
        h-[700px]
        w-[900px]
        -translate-x-1/2
        rounded-full
        bg-cyan-400/5
        blur-[200px]
        "
      />

    </div>
  );
}