import { create } from "zustand";

interface ExplorerState {
  active: boolean;
  enter: () => void;
  exit: () => void;
}

export const useExplorer = create<ExplorerState>((set) => ({
  active: false,

  enter: () => set({ active: true }),

  exit: () => set({ active: false }),
}));