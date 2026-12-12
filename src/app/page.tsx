import Odyssey from "@/odyssey/Odyssey";
import Story from "@/odyssey/Story";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <Odyssey>
      <Story />
    </Odyssey>
  );
}
