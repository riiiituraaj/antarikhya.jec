"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TeamCard from "./TeamCard";
import TeamFilter from "./TeamFilter";
import TeamStats from "./TeamStats";
import {
  departments,
  Department,
  teamMembers,
} from "./teamData";
import { Search } from "lucide-react";

export default function Team() {
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department>("All");

  const [search, setSearch] = useState("");

  const filteredMembers = useMemo(() => {
    return teamMembers.filter((member) => {
      const departmentMatch =
        selectedDepartment === "All" ||
        member.department === selectedDepartment;

      const searchMatch =
        member.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        member.role
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        member.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      return departmentMatch && searchMatch;
    });
  }, [selectedDepartment, search]);

  return (
    <section
      id="team"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-300">
            Meet The Crew
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white">
            The People Behind Antarikhya
          </h2>

          <p className="mt-6 text-lg text-slate-400 leading-relaxed">
            Engineers, designers, researchers, dreamers, and explorers working
            together to bring astronomy closer to everyone.
          </p>
        </motion.div>

        {/* Stats */}

        <TeamStats />

        {/* Search */}

        <div className="mx-auto mb-10 max-w-xl">
          <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
            <Search
              size={18}
              className="mr-3 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search members..."
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Filter */}

        <TeamFilter
          departments={departments}
          selected={selectedDepartment}
          onSelect={setSelectedDepartment}
        />

        {/* Cards */}

        <motion.div
          layout
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <TeamCard
                  member={member}
                  index={index}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}

        {filteredMembers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <h3 className="text-2xl font-bold text-white">
              No crew members found
            </h3>

            <p className="mt-3 text-slate-400">
              Try another department or search term.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}