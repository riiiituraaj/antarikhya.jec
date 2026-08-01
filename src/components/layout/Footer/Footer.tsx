"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaRocket,
} from "react-icons/fa";

const links = [
  { name: "About", href: "#about" },
  { name: "Events", href: "#events" },
  { name: "Gallery", href: "#gallery" },
  { name: "Team", href: "#team" },
  { name: "Observatory", href: "/observatory" },
];

const socials = [
  {
    icon: FaInstagram,
    href: "https://instagram.com/",
    label: "Instagram",
  },
  {
    icon: FaGithub,
    href: "https://github.com/",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:antarikhya@jec.ac.in",
    label: "Email",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cyan-500/10 bg-[#02040A]">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[450px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-8 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-2xl font-light italic text-slate-200 md:text-4xl">
            “Some look at the stars.
          </p>

          <p className="mt-2 text-2xl font-light italic text-cyan-300 md:text-4xl">
            We choose to understand them.”
          </p>
        </motion.div>

        <div className="mt-24 grid gap-14 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <FaRocket
                size={26}
                className="text-cyan-300 -rotate-45"
              />

              <h2 className="text-3xl font-black tracking-widest text-white">
                ANTARIKHYA
              </h2>
            </div>

            <p className="mt-5 leading-8 text-slate-400">
              Space Forum of Jorhat Engineering College dedicated to astronomy,
              astrophysics, space exploration and scientific curiosity.
            </p>
          </div>

          <div>
            <h3 className="mb-6 font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Explore
            </h3>

            <div className="space-y-4">
              {links.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-2 text-slate-400 transition hover:text-white"
                >
                  {item.name}

                  <ArrowUpRight
                    size={15}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Current Sky
            </h3>

            <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <SkyItem label="Moon Phase" value="Waxing Gibbous" />
              <SkyItem label="Visibility" value="Excellent" />
              <SkyItem label="Cloud Cover" value="18%" />
              <SkyItem label="ISS Status" value="Live Tracking Soon" />
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Connect
            </h3>

            <div className="flex gap-4">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_40px_rgba(34,211,238,.35)]"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>

            <p className="mt-8 leading-8 text-slate-400">
              Jorhat Engineering College
              <br />
              Assam, India
            </p>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 text-sm text-slate-500 md:flex-row">
          <p>
            © 2026 Antarikhya • Space Forum of Jorhat Engineering College
          </p>

          <p>Designed & Developed with curiosity ✦</p>
        </div>
      </div>
    </footer>
  );
}

function SkyItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-3 last:border-none">
      <span className="text-slate-400">{label}</span>

      <span className="font-medium text-white">{value}</span>
    </div>
  );
}