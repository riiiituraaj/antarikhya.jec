"use client";

import { motion } from "framer-motion";

export default function HeroHUD() {
  return (
    <>
      {/* Outer Ring */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 80,
          ease: "linear",
        }}
        className="
        absolute
        h-[760px]
        w-[760px]
        rounded-full
        border
        border-cyan-400/10
        "
      />

      {/* Inner Ring */}

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 50,
          ease: "linear",
        }}
        className="
        absolute
        h-[620px]
        w-[620px]
        rounded-full
        border
        border-dashed
        border-cyan-300/10
        "
      />

      {/* Target */}

      <div
        className="
        absolute
        h-4
        w-4
        rounded-full
        bg-cyan-400
        top-[18%]
        left-[50%]
        -translate-x-1/2
        shadow-[0_0_20px_rgba(34,211,238,.8)]
        "
      />

      {/* Telemetry */}

      <div
        className="
        absolute
        left-0
        top-1/2
        rounded-xl
        border
        border-cyan-400/10
        bg-black/30
        px-4
        py-2
        backdrop-blur-xl
        "
      >
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300">
          SIGNAL LOCK
        </p>
      </div>

      {/* Right */}

      <div
        className="
        absolute
        right-0
        bottom-1/3
        rounded-xl
        border
        border-cyan-400/10
        bg-black/30
        px-4
        py-2
        backdrop-blur-xl
        "
      >
        <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-300">
          ALTITUDE
        </p>

        <p className="mt-1 text-white font-semibold">
          408 KM
        </p>
      </div>
    </>
  );
}