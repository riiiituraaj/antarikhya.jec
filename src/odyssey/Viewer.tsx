import dynamic from "next/dynamic";
import { GlassModal } from "@/components/glass/Glass";
import type { Settings, Body } from "./scene";
const Controls = dynamic(() => import("./astro/Controls"), { ssr: false });
export type Props = {
  standalone: boolean;
  body: Body | null;
  live: boolean;
  reduce: boolean;
  choose: (id: Body | null) => void;
  draw: (change: Partial<Settings>, factor?: number) => void;
};
export default function Viewer(props: Props) {
  const controls = props.body && <Controls {...props} body={props.body} />;
  if (props.standalone) return <main className="viewer">{controls}</main>;
  return (
    <GlassModal
      open={!!props.body}
      ariaLabel="Observatory"
      className="viewer"
      onClose={() => props.choose(null)}
    >
      {controls}
    </GlassModal>
  );
}
