"use client";

import { motion } from "framer-motion";
import { GalleryCategory } from "./gallerydata";

interface GalleryFilterProps {
  categories: GalleryCategory[];
  selected: GalleryCategory;
  onSelect: (category: GalleryCategory) => void;
}

export default function GalleryFilter({
  categories,
  selected,
  onSelect,
}: GalleryFilterProps) {
  return (
    <div className="mb-14 flex flex-wrap items-center justify-center gap-3">
      {categories.map((category) => {
        const active = selected === category;

        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className="relative overflow-hidden rounded-full"
          >
            {active && (
              <motion.div
                layoutId="gallery-active-pill"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 28,
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
              />
            )}

            <span
              className={`relative z-10 block rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300 ${
                active
                  ? "border-cyan-400 text-white"
                  : "border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
              }`}
            >
              {category}
            </span>
          </button>
        );
      })}
    </div>
  );
}