"use client";

import { motion } from "framer-motion";

import NavDesktop from "./NavDesktop";
import NavLogo from "./NavLogo";
import NavMobile from "./NavMobile";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="
        fixed
        top-6
        left-1/2
        -translate-x-1/2
        z-50
        w-[92%]
        max-w-[1550px]
      "
    >
      <div
        className="
          flex
          h-[72px]
          items-center
          justify-between
          rounded-full
          border
          border-white/10
          bg-slate-900/55
          px-8
          backdrop-blur-3xl
          shadow-[0_10px_60px_rgba(0,0,0,.35)]
        "
      >
        <NavLogo />

        <NavDesktop />

        <div className="flex items-center gap-4">
          <Button
            className="
              hidden
              rounded-full
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              px-7
              py-6
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-[0_0_35px_rgba(34,211,238,.35)]
              lg:flex
            "
          >
            Explore →
          </Button>

          <NavMobile />
        </div>
      </div>
    </motion.header>
  );
}