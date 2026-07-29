import Background from "@/components/background";
import Hero from "@/components/hero";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030A]">
      {/* <Background /> */}
      <Navbar />
      <Hero />
    </main>
  );
}