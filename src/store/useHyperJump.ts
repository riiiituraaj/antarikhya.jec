import { create } from "zustand";

interface HyperJumpState {
  active: boolean;

  start: () => void;

  stop: () => void;
}

export const useHyperJump =
create<HyperJumpState>((set)=>({

active:false,

start:()=>set({
active:true
}),

stop:()=>set({
active:false
})

}));