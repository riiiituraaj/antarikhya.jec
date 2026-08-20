import { create } from "zustand";

export type Planet =
  | "earth"
  | "moon"
  | "saturn"
  | null;

interface ObservatoryState {
  selected: Planet;
  hovered: Planet;

  setSelected: (planet: Planet) => void;
  setHovered: (planet: Planet) => void;

  reset: () => void;
}

export const useObservatory = create<ObservatoryState>((set) => ({
  selected: null,

  hovered: null,

  setSelected: (planet) =>
    set({
      selected: planet,
    }),

  setHovered: (planet) =>
    set({
      hovered: planet,
    }),

  reset: () =>
    set({
      selected: null,
      hovered: null,
    }),
}));