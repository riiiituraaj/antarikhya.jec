"use client";

import { motion } from "framer-motion";
import { Department } from "./teamData";

interface TeamFilterProps {
  departments: Department[];
  selected: Department;
  onSelect: (department: Department) => void;
}

export default function TeamFilter({
  departments,
  selected,
  onSelect,
}: TeamFilterProps) {
  return (
    <div className="mb-16 flex flex-wrap items-center justify-center gap-3">
      {departments.map((department) => {
        const active = department === selected;

        return (
          <button
            key={department}
            onClick={() => onSelect(department)}
            className="relative overflow-hidden rounded-full"
          >
            {active && (
              <motion.div
                layoutId="team-filter-pill"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500"
              />
            )}

            <span
              className={`relative z-10 block rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300 ${
                active
                  ? "border-cyan-400 text-white"
                  : "border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
              }`}
            >
              {department}
            </span>
          </button>
        );
      })}
    </div>
  );
}