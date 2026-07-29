"use client";

import { motion } from "framer-motion";

export default function Glow() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
        }}
        className="
        absolute
        -left-72
        top-0
        h-[900px]
        w-[900px]
        rounded-full
        bg-blue-500/20
        blur-[180px]
        "
      />

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 24,
        }}
        className="
        absolute
        right-[-350px]
        bottom-[-350px]
        h-[1000px]
        w-[1000px]
        rounded-full
        bg-cyan-400/10
        blur-[220px]
        "
      />
    </>
  );
}