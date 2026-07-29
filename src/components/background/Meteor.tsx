"use client";

import { motion } from "framer-motion";

export default function Meteor() {
  return (
    <motion.div
      animate={{
        x: [-200, 1800],
        y: [0, 800],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 9,
        repeatDelay: 8,
      }}
      className="
      absolute
      top-32
      left-0
      h-px
      w-44
      rotate-[-25deg]
      bg-gradient-to-r
      from-white
      to-transparent
      "
    />
  );
}