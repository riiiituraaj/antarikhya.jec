"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Users,
  Telescope,
  Rocket,
  Stars,
} from "lucide-react";

interface CounterProps {
  end: number;
}

function Counter({ end }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const duration = 1200;
    const stepTime = Math.max(10, Math.floor(duration / end));

    const timer = setInterval(() => {
      current++;

      setCount(current);

      if (current >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [end]);

  return <>{count}</>;
}

const stats = [
  {
    title: "Members",
    value: 38,
    icon: Users,
    suffix: "+",
  },
  {
    title: "Departments",
    value: 6,
    icon: Rocket,
  },
  {
    title: "Observation Nights",
    value: 120,
    icon: Telescope,
    suffix: "+",
  },
  {
    title: "Events Conducted",
    value: 30,
    icon: Stars,
    suffix: "+",
  },
];

export default function TeamStats() {
  return (
    <div className="mb-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.title}
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.08,
            }}
            whileHover={{
              y: -6,
            }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            {/* Glow */}

            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition duration-500 group-hover:bg-cyan-500/20" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  {item.title}
                </p>

                <h3 className="mt-4 text-5xl font-black text-white">
                  <Counter end={item.value} />
                  {item.suffix ?? ""}
                </h3>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4 text-cyan-300 transition duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Icon size={28} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}