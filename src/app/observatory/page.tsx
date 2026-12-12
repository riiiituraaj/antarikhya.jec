import { bodies } from "@/odyssey/scene";
import Odyssey from "@/odyssey/Odyssey";
export const metadata = {
  title: "Observatory · Antarikhya–JEC",
  description:
    "Explore the Sun, eight planets, the Moon and a black hole. Compare worlds and simulate their motion.",
  alternates: { canonical: "/observatory" },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ body?: string }>;
}) {
  const { body } = await searchParams;
  return <Odyssey initial={bodies.find((id) => id === body) ?? "earth"} />;
}
