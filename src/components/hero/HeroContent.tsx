"use client";

import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="relative z-20 flex flex-col">

      {/* Badge */}

      <div className="hero-badge">

        <div
          className="
          inline-flex
          items-center
          gap-3
          rounded-full
          border
          border-cyan-400/20
          bg-cyan-400/5
          px-5
          py-2
          backdrop-blur-xl
          "
        >
          <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />

          <span
            className="
            text-xs
            uppercase
            tracking-[0.45em]
            text-cyan-300
            "
          >
            Antarikhya • Space Forum of JEC
          </span>

        </div>

      </div>

      {/* Heading */}

      <h1
        className="
        hero-title
        mt-14
        font-black
        leading-[0.88]
        tracking-[-0.06em]
        "
      >

        <span
          className="
          block
          text-6xl
          md:text-7xl
          xl:text-8xl
          2xl:text-[9rem]
          text-white
          "
        >
          OBSERVE
        </span>

        <span
          className="
          block
          text-6xl
          md:text-7xl
          xl:text-8xl
          2xl:text-[9rem]
          text-white
          "
        >
          THE
        </span>

        <span
          className="
          block
          bg-gradient-to-r
          from-cyan-300
          via-blue-400
          to-indigo-400
          bg-clip-text
          text-6xl
          md:text-7xl
          xl:text-8xl
          2xl:text-[9rem]
          text-transparent
          "
        >
          UNIVERSE
        </span>

      </h1>

      {/* Description */}

      <p
        className="
        hero-description
        mt-18
        max-w-2xl
        text-lg
        leading-9
        text-slate-400
        "
      >
        Antarikhya is the official Space Forum of
        Jorhat Engineering College, dedicated to
        astronomy, astrophotography, research,
        innovation and scientific exploration.
        Our mission is to inspire curiosity and
        connect students with the wonders of the cosmos.
      </p>

      {/* Buttons */}

      <div className="hero-buttons">

        <HeroButtons />

      </div>

      {/* Stats */}

      <div className="mt-16">

        <HeroStats />

      </div>

    </div>
  );
}