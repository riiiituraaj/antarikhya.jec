"use client";

import Background from "@/components/background";
//
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/about";
import Hero from "@/components/hero";
import Timeline from "@/components/sections/timeline";
import Events from "@/components/sections/events/Events";
import Observatory from "@/components/sections/observatory";
import Gallery from "@/components/sections/gallery/Gallery";
import Team from "@/components/sections/team/Team";

export default function HomeClient() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030A]">
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Events />
      <Observatory />
      <Gallery />
      <Team />
  
    </main>
  );

}