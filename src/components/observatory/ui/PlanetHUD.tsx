"use client";

import { AnimatePresence, motion } from "framer-motion";

import { useObservatory } from "@/store/useObservatory";
import { useExplorer } from "@/store/useExplorer";

import { planetData } from "./PlanetData";
import PlanetTitle from "./PlanetTitle";
import PlanetStats from "./PlanetStats";
import ExploreButton from "./ExploreButton";

export default function PlanetHUD() {
  const selected = useObservatory((s) => s.selected);

  const exploring = useExplorer((s) => s.active);
  const exit = useExplorer((s) => s.exit);

  if (!selected) return null;

  const planet = planetData[selected];

  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0,
          x: 80,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        exit={{
          opacity: 0,
          x: 80,
        }}
        transition={{
          duration: 0.45,
        }}
        className="
          absolute
          right-10
          top-1/2
          -translate-y-1/2
          w-96
          rounded-3xl
          border
          border-white/10
          bg-white/10
          p-8
          text-white
          shadow-[0_0_80px_rgba(0,0,0,0.45)]
          backdrop-blur-3xl
          z-50
        "
      >
        <PlanetTitle
          emoji={planet.emoji}
          title={planet.title}
          subtitle={planet.subtitle}
        />

        <PlanetStats
          stats={planet.stats}
        />

        {!exploring ? (
          <ExploreButton />
        ) : (
          <button
            onClick={exit}
            className="
              mt-8
              w-full
              rounded-2xl
              border
              border-red-500/20
              bg-red-500/20
              py-3
              text-white
              transition
              hover:bg-red-500/30
            "
          >
            ← Back to Observatory
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}