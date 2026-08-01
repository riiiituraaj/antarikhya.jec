"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { TeamMember } from "./teamData";

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

export default function TeamCard({
  member,
  index,
}: TeamCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-60, 60], [8, -8]),
    {
      stiffness: 180,
      damping: 18,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-60, 60], [-8, 8]),
    {
      stiffness: 180,
      damping: 18,
    }
  );

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{
        opacity: 0,
        y: 80,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Glow */}

      <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-700 group-hover:bg-cyan-400/20" />

      {/* Orbit Grid */}

      <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,.08),transparent_70%)]" />
      </div>

      <div className="relative p-8">

        {/* Avatar */}

        <div className="relative mx-auto mb-8 flex h-44 w-44 items-center justify-center">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-cyan-400/20"
          >
            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-cyan-400/30"
          >
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-110"
            />
          </motion.div>
        </div>

        {/* Info */}

        <div className="text-center">

          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-cyan-300">
            {member.department}
          </span>

          <h3 className="mt-5 text-2xl font-bold text-white">
            {member.name}
          </h3>

          <p className="mt-2 text-slate-400">
            {member.role}
          </p>

        </div>

        {/* Skills */}

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Social Icons */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex justify-center gap-4"
        >
          {member.github && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,.25)]"
            >
              <FaGithub size={18} />
            </a>
          )}

          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,.25)]"
            >
              <FaLinkedin size={18} />
            </a>
          )}

          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,.25)]"
            >
              <FaInstagram size={18} />
            </a>
          )}
        </motion.div>

      </div>

      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-cyan-400/0 transition-all duration-500 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_60px_rgba(34,211,238,.25)]" />
    </motion.div>
  );
}