"use client";

import { useExplorer } from "@/store/useExplorer";

export default function ExploreButton() {
  const enter = useExplorer((state) => state.enter);

  return (
    <button
      onClick={enter}
      className="
        mt-8
        w-full
        rounded-2xl
        border
        border-blue-400/20
        bg-blue-500/20
        py-3
        text-white
        transition
        hover:bg-blue-500/30
      "
    >
      Explore Planet
    </button>
  );
}